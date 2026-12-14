#!/usr/bin/env python3
"""
Enterprise Atomic Release Deployer for Client VPS (129.121.94.176).
Deploys static builds into read-only `/var/www/sites/<site>/releases/<timestamp>-<sha>/`,
records SHA-256 tamper-check manifests, flips `current` symlink atomically, reloads Nginx,
verifies live HTTP routes, and prunes older releases.
"""
import argparse, gzip, hashlib, json, os, re, shutil, ssl, subprocess, sys, tarfile, tempfile, urllib.error, urllib.request
from datetime import datetime, timezone
from pathlib import Path
import paramiko

ROOT = Path(__file__).resolve().parents[2]

SITES = {
    'aldertonfamilymediation': {
        'site_dir': ROOT / 'Sites/Jason/family-mediation/aldertonfamilymediation',
        'out_dir': ROOT / 'Sites/Jason/family-mediation/aldertonfamilymediation/out',
        'live_url': 'https://www.aldertonfamilymediation.co.uk',
        'gatekeeper': True,
        'expect_post_403': True,
    },
    'cavendishfamilymediation': {
        'site_dir': ROOT / 'Sites/Jason/family-mediation/cavendishfamilymediation',
        'out_dir': ROOT / 'Sites/Jason/family-mediation/cavendishfamilymediation/out',
        'live_url': 'https://www.cavendishfamilymediation.co.uk',
        'gatekeeper': True,
        'expect_post_403': True,
    },
    'peptides-uk': {
        'site_dir': ROOT / 'Sites/Jason/peptides/peptides-uk',
        'out_dir': ROOT / 'Sites/Jason/peptides/peptides-uk/out',
        'live_url': 'https://peptides-uk.org',
        'gatekeeper': False,
        'expect_post_403': False,
    },
    'trustlypharma': {
        'site_dir': ROOT / 'Sites/Jason/peptides/trustlypharma',
        'out_dir': ROOT / 'Sites/Jason/peptides/trustlypharma/out',
        'live_url': 'https://trustlypharma.uk',
        'gatekeeper': False,
        'expect_post_403': False,
    },
    'aminoacidsupplements': {
        'site_dir': ROOT / 'Sites/Jason/peptides/aminoacidsupplements',
        'out_dir': ROOT / 'Sites/Jason/peptides/aminoacidsupplements/out',
        'live_url': 'https://aminoacidsupplements.co',
        'gatekeeper': False,
        'expect_post_403': False,
    },
}


def run_ssh(ssh, cmd):
    _, out, err = ssh.exec_command(cmd, timeout=180)
    rc = out.channel.recv_exit_status()
    o = out.read().decode('utf-8', 'replace').strip()
    e = err.read().decode('utf-8', 'replace').strip()
    if rc != 0:
        raise RuntimeError(f'SSH command failed ({rc}): {cmd}\nOUT: {o}\nERR: {e}')
    return o, e


def git_short_sha():
    try:
        return subprocess.check_output(['git', 'rev-parse', '--short', 'HEAD'], cwd=str(ROOT)).decode().strip()
    except Exception:
        return 'nogit'


def verify_local_export(key, out_dir: Path, run_gatekeeper: bool):
    for required in ('index.html', 'robots.txt', 'sitemap.xml', '404.html'):
        if not (out_dir / required).exists():
            raise FileNotFoundError(f'[{key}] Missing required export file: {out_dir / required}')

    css_files = list((out_dir / '_next/static/css').glob('*.css')) if (out_dir / '_next/static/css').exists() else []
    if not css_files or max(f.stat().st_size for f in css_files) < 40000:
        raise RuntimeError(f'[{key}] CSS bundle missing or < 40 KB (Tailwind purge failure guard)')

    html_files = [
        p for p in sorted(out_dir.rglob('*.html'))
        if p.name not in ('404.html', '_not-found.html') and '/404/' not in p.as_posix()
    ]
    for hp in html_files:
        txt = hp.read_text('utf-8', 'replace')
        rel = hp.relative_to(out_dir).as_posix()
        if 'cmd-banner.js' not in txt or 'id="cmd-banner-slot"' not in txt:
            raise RuntimeError(f'[{key}] {rel}: Missing FlowCMD cmd-banner.js or #cmd-banner-slot')
        for hidden_name in ('_template', '_captcha', '_blacklist'):
            if re.search(rf'<input[^>]+type=["\']hidden["\'][^>]+name=["\']{hidden_name}["\']', txt, re.I):
                raise RuntimeError(f'[{key}] {rel}: Legacy FormSubmit hidden input {hidden_name} detected')
        if re.search(r'<meta[^>]+property=["\']og:type["\'][^>]+content=["\']article["\']', txt, re.I):
            has_article_type = re.search(
                r'"@type"\s*:\s*(?:\[[^\]]*"(?:Article|ScholarlyArticle|TechArticle|BlogPosting|NewsArticle)"|"(?:Article|ScholarlyArticle|TechArticle|BlogPosting|NewsArticle)")',
                txt,
            )
            if not has_article_type:
                raise RuntimeError(f'[{key}] {rel}: og:type=article missing Article JSON-LD schema')
            if '"datePublished"' not in txt or '"dateModified"' not in txt:
                raise RuntimeError(f'[{key}] {rel}: Article JSON-LD missing datePublished or dateModified')

    if run_gatekeeper:
        gk = ROOT / 'handoff/scripts/gatekeeper.py'
        if gk.exists():
            subprocess.check_call([sys.executable, str(gk), '--dir', str(out_dir)], cwd=str(ROOT))


def build_manifest(out_dir: Path) -> str:
    lines = []
    for p in sorted(out_dir.rglob('*')):
        if not p.is_file() or p.name == '.htaccess':
            continue
        rel = './' + p.relative_to(out_dir).as_posix()
        digest = hashlib.sha256(p.read_bytes()).hexdigest()
        lines.append(f'{digest}  {rel}')
    return '\n'.join(lines) + '\n'


def smoke_test_live(url: str, expect_post_403: bool):
    ctx = ssl.create_default_context()
    for path, expected in [('/', 200), ('/robots.txt', 200), ('/sitemap.xml', 200), ('/llms.txt', 200), ('/nonexistent-smoke-check/', 404)]:
        req = urllib.request.Request(url + path, headers={'User-Agent': 'EnterpriseDeploySmoke/1.0'})
        try:
            with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
                code = r.status
        except urllib.error.HTTPError as e:
            code = e.code
        if code != expected:
            raise RuntimeError(f'Live smoke check failed for {url}{path}: got {code}, expected {expected}')
    if expect_post_403:
        req = urllib.request.Request(url + '/', method='POST', data=b'x=1', headers={'User-Agent': 'EnterpriseDeploySmoke/1.0'})
        try:
            urllib.request.urlopen(req, timeout=10, context=ctx)
            raise RuntimeError(f'POST {url}/ unexpectedly succeeded (expected 403)')
        except urllib.error.HTTPError as e:
            if e.code != 403:
                raise RuntimeError(f'POST {url}/ returned {e.code}, expected 403')


PRECOMPRESS_EXTS = {'.html', '.css', '.js', '.svg', '.json', '.xml'}
PRECOMPRESS_NAMES = {'index.txt'}
PRECOMPRESS_SKIP = {'robots.txt', 'llms.txt', 'llms-full.txt'}


def populate_precompressed_gz(stage_dir: Path):
    for p in list(stage_dir.rglob('*')):
        if not p.is_file() or p.name in PRECOMPRESS_SKIP or p.suffix == '.gz':
            continue
        if p.suffix not in PRECOMPRESS_EXTS and p.name not in PRECOMPRESS_NAMES:
            continue
        raw = p.read_bytes()
        if len(raw) <= 256:
            continue
        gz_path = Path(str(p) + '.gz')
        gz_bytes = gzip.compress(raw, compresslevel=9)
        if len(gz_bytes) < len(raw):
            gz_path.write_bytes(gz_bytes)
            st = p.stat()
            os.utime(gz_path, (st.st_atime, st.st_mtime))


def deploy_one(ssh, sftp, key: str, source_override: Path | None, release_id: str, keep: int, skip_smoke: bool):
    cfg = SITES[key]
    out_dir = source_override or cfg['out_dir']
    print(f'\n=== [{key}] Verifying export at {out_dir} ===', flush=True)
    verify_local_export(key, out_dir, cfg['gatekeeper'])

    base_dir = f'/var/www/sites/{key}'
    rel_dir = f'{base_dir}/releases/{release_id}'
    man_file = f'{base_dir}/manifests/{release_id}.sha256'
    current_link = f'{base_dir}/current'

    with tempfile.TemporaryDirectory() as td:
        stage_dir = Path(td) / 'stage'
        shutil.copytree(out_dir, stage_dir, ignore=shutil.ignore_patterns('.htaccess'))
        populate_precompressed_gz(stage_dir)
        manifest_txt = build_manifest(stage_dir)
        tgz_path = Path(td) / f'{key}.tar.gz'
        with tarfile.open(tgz_path, 'w:gz') as tf:
            for p in sorted(stage_dir.rglob('*')):
                tf.add(p, arcname=p.relative_to(stage_dir).as_posix(), recursive=False)
        size_mb = tgz_path.stat().st_size / (1024 * 1024)
        remote_tgz = f'/tmp/{key}-{release_id}.tar.gz'
        print(f'[{key}] Uploading {size_mb:.2f} MB -> {rel_dir}...', flush=True)
        sftp.put(str(tgz_path), remote_tgz)

    run_ssh(ssh, f'mkdir -p {base_dir}/releases {base_dir}/manifests && rm -rf {rel_dir} && mkdir -p {rel_dir} && tar -xzf {remote_tgz} -C {rel_dir} && rm -f {remote_tgz}')
    with sftp.file(man_file, 'w') as mf:
        mf.write(manifest_txt)

    # Lock permissions strictly read-only for www-data
    run_ssh(ssh, f'chown -R root:www-data {rel_dir} {man_file} && find {rel_dir} -type d -exec chmod 755 {{}} + && find {rel_dir} -type f -exec chmod 644 {{}} + && chmod 640 {man_file}')

    # Pre-switch sanity + SHA256 verify inside extracted dir
    run_ssh(ssh, f'cd {rel_dir} && sha256sum -c {man_file} >/dev/null')
    run_ssh(ssh, f'ln -sfn {rel_dir} {current_link}')
    run_ssh(ssh, 'nginx -t && systemctl reload nginx')
    print(f'[{key}] Switched current -> {release_id} cleanly.', flush=True)

    if not skip_smoke:
        smoke_test_live(cfg['live_url'], cfg['expect_post_403'])
        print(f'[{key}] Live smoke checks PASSED ({cfg["live_url"]}).', flush=True)

    # Prune older releases, keeping newest `keep`
    run_ssh(ssh, f'cd {base_dir}/releases && ls -1dt */ | tail -n +{keep + 1} | xargs -r rm -rf')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', required=True, choices=list(SITES.keys()) + ['all'])
    ap.add_argument('--source', help='Optional custom local out/ directory (single site only)')
    ap.add_argument('--build', action='store_true', help='Run pnpm build locally before deploying')
    ap.add_argument('--keep', type=int, default=5, help='Number of historical releases to keep')
    ap.add_argument('--skip-smoke', action='store_true')
    args = ap.parse_args()

    targets = list(SITES.keys()) if args.site == 'all' else [args.site]
    if args.source and len(targets) > 1:
        raise SystemExit('--source can only be used with a single --site')

    if args.build:
        for k in targets:
            print(f'Building {k} locally...', flush=True)
            subprocess.check_call(['pnpm', '-C', str(SITES[k]['site_dir']), 'build'])

    release_id = f"{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S')}-{git_short_sha()}"
    creds = json.loads((ROOT / '.secrets/client_vps.json').read_text())
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    connect_kwargs = {
        'port': creds['port'],
        'username': creds['user'],
        'timeout': 15,
    }
    if creds.get('keyFile'):
        connect_kwargs['key_filename'] = os.path.expanduser(creds['keyFile'])
    if creds.get('pass'):
        connect_kwargs['password'] = creds['pass']
    ssh.connect(creds['host'], **connect_kwargs)
    sftp = ssh.open_sftp()

    try:
        for k in targets:
            deploy_one(ssh, sftp, k, Path(args.source) if args.source else None, release_id, args.keep, args.skip_smoke)
    finally:
        sftp.close()
        ssh.close()


if __name__ == '__main__':
    main()
