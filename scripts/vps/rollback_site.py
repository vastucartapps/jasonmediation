#!/usr/bin/env python3
"""
Instant Sub-Second Symlink Rollback & SHA-256 Tamper Verifier for Client VPS (129.121.94.176).
Usage:
  python3 scripts/vps/rollback_site.py --site aldertonfamilymediation --list
  python3 scripts/vps/rollback_site.py --site aldertonfamilymediation --verify-integrity
  python3 scripts/vps/rollback_site.py --site aldertonfamilymediation [--to <release_id>]
"""
import argparse, json, os, ssl, urllib.error, urllib.request
from pathlib import Path
import paramiko

ROOT = Path(__file__).resolve().parents[2]

SITE_URLS = {
    'aldertonfamilymediation': 'https://www.aldertonfamilymediation.co.uk',
    'cavendishfamilymediation': 'https://www.cavendishfamilymediation.co.uk',
    'peptides-uk': 'https://peptides-uk.org',
    'trustlypharma': 'https://trustlypharma.uk',
    'aminoacidsupplements': 'https://aminoacidsupplements.co',
}


def run_ssh(ssh, cmd):
    _, out, err = ssh.exec_command(cmd, timeout=120)
    rc = out.channel.recv_exit_status()
    return rc, out.read().decode('utf-8', 'replace').strip(), err.read().decode('utf-8', 'replace').strip()


def verify_live_home(url):
    req = urllib.request.Request(url + '/', headers={'User-Agent': 'EnterpriseRollbackCheck/1.0'})
    with urllib.request.urlopen(req, timeout=12, context=ssl.create_default_context()) as r:
        return r.status


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', required=True, choices=list(SITE_URLS.keys()) + ['all'])
    ap.add_argument('--list', action='store_true', help='List stored releases and active target')
    ap.add_argument('--to', help='Specific release folder name to activate')
    ap.add_argument('--verify-integrity', action='store_true', help='Verify live files match SHA-256 release manifest')
    args = ap.parse_args()

    targets = list(SITE_URLS.keys()) if args.site == 'all' else [args.site]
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

    failures = 0
    for site in targets:
        base = f'/var/www/sites/{site}'
        rc, cur_out, _ = run_ssh(ssh, f'basename "$(readlink -f {base}/current 2>/dev/null || true)"')
        active = cur_out.strip()
        _, rels_out, _ = run_ssh(ssh, f'ls -1dt {base}/releases/*/ 2>/dev/null | xargs -r -n1 basename')
        releases = [r for r in rels_out.splitlines() if r.strip()]

        if args.list:
            print(f'[{site}] active={active} | releases={releases}')
            continue

        if args.verify_integrity:
            man = f'{base}/manifests/{active}.sha256'
            rc_m, out_m, err_m = run_ssh(ssh, f'test -f {man} && cd {base}/current && sha256sum -c {man} --quiet')
            status_str = 'INTACT (0 tampered/missing files)' if rc_m == 0 else f'TAMPER/MISMATCH DETECTED ({err_m or out_m})'
            print(f'[{site}] active={active} -> {status_str}')
            if rc_m != 0:
                failures += 1
            continue

        target_rel = args.to
        if not target_rel:
            others = [r for r in releases if r != active]
            if not others:
                print(f'[{site}] No previous release available to roll back to (active={active}).')
                failures += 1
                continue
            target_rel = others[0]
        elif target_rel not in releases:
            print(f'[{site}] Release {target_rel!r} not found. Available: {releases}')
            failures += 1
            continue

        rel_path = f'{base}/releases/{target_rel}'
        rc_s, _, err_s = run_ssh(ssh, f'ln -sfn {rel_path} {base}/current && nginx -t && systemctl reload nginx')
        if rc_s != 0:
            print(f'[{site}] Rollback failed: {err_s}')
            failures += 1
            continue

        code = verify_live_home(SITE_URLS[site])
        print(f'[{site}] Rolled back {active} -> {target_rel} | Live {SITE_URLS[site]}/ -> HTTP {code}')

    ssh.close()
    raise SystemExit(1 if failures else 0)


if __name__ == '__main__':
    main()
