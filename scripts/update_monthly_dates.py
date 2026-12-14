#!/usr/bin/env python3
"""
Monthly Automated Date & Freshness Synchronizer for All 5 Portfolio Sites.

Updates ONLY modification / review timestamps across:
  1. packages/core/src/config/freshness.ts        (aldertonfamilymediation + cavendishfamilymediation)
  2. Sites/Jason/peptides/aminoacidsupplements/src/data/freshness.ts
  3. Sites/Jason/peptides/peptides-uk/src/data/freshness.ts
  4. Sites/Jason/peptides/trustlypharma/src/data/freshness.ts
  5. Sites/Jason/peptides/aminoacidsupplements/content/posts/*.json (isoModified only)

Original publication timestamps (datePublished / isoDate / publishedDate) are NEVER modified.
Enforces full ISO-8601 UTC format (YYYY-MM-DDT09:00:00+00:00) for JSON-LD / OG tags and
unambiguous UK full date format ('1 January 2027') inside visible <time dateTime="..."> tags.

Usage:
  python3 scripts/update_monthly_dates.py --dry-run
  python3 scripts/update_monthly_dates.py --date 2027-01-01
  python3 scripts/update_monthly_dates.py --deploy
"""

from __future__ import annotations

import argparse
import datetime
import glob
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

FRESHNESS_FILES = [
    ROOT / "packages/core/src/config/freshness.ts",
    ROOT / "Sites/Jason/peptides/aminoacidsupplements/src/data/freshness.ts",
    ROOT / "Sites/Jason/peptides/peptides-uk/src/data/freshness.ts",
    ROOT / "Sites/Jason/peptides/trustlypharma/src/data/freshness.ts",
]

POSTS_GLOB = str(ROOT / "Sites/Jason/peptides/aminoacidsupplements/content/posts/*.json")

ALL_SITES = [
    "peptides-uk",
    "trustlypharma",
    "aminoacidsupplements",
    "aldertonfamilymediation",
    "cavendishfamilymediation",
]


def format_dates(target: datetime.date) -> tuple[str, str, str]:
    iso_ts = f"{target.strftime('%Y-%m-%d')}T09:00:00+00:00"
    display = f"{target.day} {target.strftime('%B %Y')}"
    dmy = target.strftime("%d-%m-%Y")
    return iso_ts, display, dmy


def update_ts_file(path: Path, iso_ts: str, display: str, dmy: str, dry_run: bool) -> bool:
    if not path.exists():
        print(f"SKIP missing: {path}")
        return False
    original = path.read_text(encoding="utf-8")
    updated = original
    updated = re.sub(
        r"export const SITE_LAST_MODIFIED_ISO = '[^']+';",
        f"export const SITE_LAST_MODIFIED_ISO = '{iso_ts}';",
        updated,
    )
    updated = re.sub(
        r"export const SITE_LAST_MODIFIED_DISPLAY = '[^']+';",
        f"export const SITE_LAST_MODIFIED_DISPLAY = '{display}';",
        updated,
    )
    updated = re.sub(
        r"export const SITE_LAST_MODIFIED_DMY = '[^']+';",
        f"export const SITE_LAST_MODIFIED_DMY = '{dmy}';",
        updated,
    )
    if updated != original:
        print(f"{'[DRY-RUN] ' if dry_run else ''}Updated {path.relative_to(ROOT)} -> {iso_ts} ({display})")
        if not dry_run:
            path.write_text(updated, encoding="utf-8")
        return True
    print(f"Unchanged: {path.relative_to(ROOT)}")
    return False


def update_blog_jsons(iso_ts: str, dry_run: bool) -> int:
    changed = 0
    for p_str in sorted(glob.glob(POSTS_GLOB)):
        p = Path(p_str)
        data = json.loads(p.read_text(encoding="utf-8"))
        if data.get("isoModified") != iso_ts:
            data["isoModified"] = iso_ts
            changed += 1
            if not dry_run:
                p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{'[DRY-RUN] ' if dry_run else ''}Blog JSONs updated: {changed}")
    return changed


def _precompress_gz(directory: Path) -> None:
    import gzip as _gzip
    gz_exts = {".html", ".js", ".css", ".svg", ".json", ".xml", ".woff2"}
    for fpath in directory.rglob("*"):
        if not fpath.is_file() or fpath.name in ("robots.txt", "llms.txt", "llms-full.txt"):
            continue
        if fpath.suffix.lower() in gz_exts and fpath.stat().st_size >= 256:
            with open(fpath, "rb") as sf, _gzip.open(Path(str(fpath) + ".gz"), "wb", compresslevel=9) as df:
                df.write(sf.read())


def deploy_vps_local(iso_ts: str) -> None:
    """Runs atomic builds + releases directly on Client VPS without SSHing to itself."""
    import gzip, hashlib, shutil
    # Pull latest ContentFlow-published JSONs/images from /opt/builds/aminoacidsupplements-src first
    cf_src = Path("/opt/builds/aminoacidsupplements-src")
    repo_aas = ROOT / "Sites/Jason/peptides/aminoacidsupplements"
    if cf_src.exists():
        for jp in (cf_src / "content/posts").glob("*.json"):
            dst = repo_aas / "content/posts" / jp.name
            if not dst.exists():
                shutil.copy2(jp, dst)
        for wp in (cf_src / "public/images/posts").glob("*.webp"):
            dst = repo_aas / "public/images/posts" / wp.name
            if not dst.exists():
                shutil.copy2(wp, dst)
        # Re-apply updated isoModified to any synced ContentFlow posts
        update_blog_jsons(iso_ts, dry_run=False)

    rel_id = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S") + "-monthly"
    site_dirs = {
        "peptides-uk": ROOT / "Sites/Jason/peptides/peptides-uk",
        "trustlypharma": ROOT / "Sites/Jason/peptides/trustlypharma",
        "aminoacidsupplements": repo_aas,
        "aldertonfamilymediation": ROOT / "Sites/Jason/family-mediation/aldertonfamilymediation",
        "cavendishfamilymediation": ROOT / "Sites/Jason/family-mediation/cavendishfamilymediation",
    }
    for name, sdir in site_dirs.items():
        subprocess.check_call(["pnpm", "-C", str(sdir), "build"])
        out_dir = sdir / "out"
        if name in ("aldertonfamilymediation", "cavendishfamilymediation"):
            subprocess.check_call(
                [sys.executable, str(ROOT / "handoff/scripts/gatekeeper.py"), "--dir", str(out_dir)],
                cwd=str(ROOT),
            )
        base_dir = Path("/var/www/sites") / name
        rel_dir = base_dir / "releases" / rel_id
        man_file = base_dir / "manifests" / f"{rel_id}.sha256"
        (base_dir / "manifests").mkdir(parents=True, exist_ok=True)
        shutil.copytree(out_dir, rel_dir, dirs_exist_ok=True)
        _precompress_gz(rel_dir)
        man_lines = []
        for f in sorted(rel_dir.rglob("*")):
            if f.is_file():
                man_lines.append(f"{hashlib.sha256(f.read_bytes()).hexdigest()}  {f.relative_to(rel_dir)}")
        man_file.write_text("\n".join(man_lines) + "\n", encoding="utf-8")
        subprocess.check_call(
            f"chown -R root:www-data {rel_dir} {man_file} && "
            f"find {rel_dir} -type d -exec chmod 755 {{}} + && "
            f"find {rel_dir} -type f -exec chmod 644 {{}} + && "
            f"chmod 640 {man_file} && "
            f"ln -sfn {rel_dir} {base_dir / 'current'} && "
            f"cd {base_dir / 'releases'} && ls -1dt */ | tail -n +6 | xargs -r rm -rf",
            shell=True,
        )
    subprocess.check_call(["nginx", "-t"])
    subprocess.check_call(["systemctl", "reload", "nginx"])
    print(f"Monthly VPS-local atomic rollout complete ({rel_id}) across all 5 sites.")


def deploy_all() -> None:
    cmd = [sys.executable, str(ROOT / "scripts/vps/deploy_site.py"), "--site", "all", "--build"]
    print(f"\n>>> Rebuilding and deploying all 5 sites via {' '.join(cmd)}")
    res = subprocess.run(cmd, cwd=str(ROOT))
    if res.returncode != 0:
        raise SystemExit(f"Deployment failed with exit code {res.returncode}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Monthly dateModified updater for all 5 sites.")
    parser.add_argument("--date", help="Target date YYYY-MM-DD (defaults to today UTC)")
    parser.add_argument("--dry-run", action="store_true", help="Show planned changes without writing")
    parser.add_argument("--deploy", action="store_true", help="Rebuild and deploy all 5 sites via SSH deploy_site.py")
    parser.add_argument("--vps-local", action="store_true", help="Rebuild and publish atomic releases directly on Client VPS")
    args = parser.parse_args()

    target = (
        datetime.date.fromisoformat(args.date)
        if args.date
        else datetime.datetime.now(datetime.timezone.utc).date()
    )
    iso_ts, display, dmy = format_dates(target)
    print(f"Target freshness date: {display} | ISO: {iso_ts} | DMY: {dmy}")

    for fp in FRESHNESS_FILES:
        update_ts_file(fp, iso_ts, display, dmy, args.dry_run)
    update_blog_jsons(iso_ts, args.dry_run)

    if args.vps_local and not args.dry_run:
        deploy_vps_local(iso_ts)
    elif args.deploy:
        if args.dry_run:
            print("[DRY-RUN] Skipping deploy_site.py invocations.")
        else:
            deploy_all()


if __name__ == "__main__":
    main()
