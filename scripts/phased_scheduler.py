#!/usr/bin/env python3
"""
Autonomous Phased Deployment Scheduler for UK Family Mediation Sites
Executes staged production releases to cPanel FTPS automatically at designated timestamps.
Enforces Gatekeeper 100% PASS audit before executing any upload.
"""

import os
import sys
import time
import subprocess
import argparse
from datetime import datetime, timezone, timedelta
from pathlib import Path

# Indian Standard Time (IST) is UTC + 5:30
IST_OFFSET = timedelta(hours=5, minutes=30)
IST_TZ = timezone(IST_OFFSET)

WORKSPACE_ROOT = Path("/mnt/d/Jason Local Sites/mediation new/gemini")
ENV_CPANEL_PATH = WORKSPACE_ROOT / ".env.cpanel"

TARGET_SITES = {
    "alderton": {
        "domain": "aldertonfamilymediation.co.uk",
        "remote_dir": "/",
        "local_repo": WORKSPACE_ROOT / "Sites/Jason/family-mediation/aldertonfamilymediation",
    },
    "cavendish": {
        "domain": "cavendishfamilymediation.co.uk",
        "remote_dir": "/",
        "local_repo": WORKSPACE_ROOT / "Sites/Jason/family-mediation/cavendishfamilymediation",
    }
}

# 4-Phase Deployment Schedule (Timestamps in IST: UTC+5:30)
# Final phase lands on Monday Dec 7, 2026 at 16:00 IST (4:00 PM)
DEFAULT_SCHEDULE = [
    {
        "phase": 1,
        "name": "Phase 1: Compliance, FMCA Credentials & V2 llms.txt",
        "release_time_ist": "2026-12-01 16:00:00",
        "staging_dir": WORKSPACE_ROOT / "staging/phase1"
    },
    {
        "phase": 2,
        "name": "Phase 2: Customer Utility Expansion (Planner & Settlement Tools)",
        "release_time_ist": "2026-12-03 16:00:00",
        "staging_dir": WORKSPACE_ROOT / "staging/phase2"
    },
    {
        "phase": 3,
        "name": "Phase 3: Priority 1 Long-Tail Dispute Topic Clusters",
        "release_time_ist": "2026-12-05 16:00:00",
        "staging_dir": WORKSPACE_ROOT / "staging/phase3"
    },
    {
        "phase": 4,
        "name": "Phase 4 (Final): 1,000 AI Answer Library Hubs & Final Sitemaps",
        "release_time_ist": "2026-12-07 16:00:00",
        "staging_dir": WORKSPACE_ROOT / "staging/phase4"
    }
]

def load_cpanel_env():
    """Loads FTPS credentials from .env.cpanel"""
    credentials = {}
    if not ENV_CPANEL_PATH.exists():
        raise FileNotFoundError(f"Missing {ENV_CPANEL_PATH}")
    with open(ENV_CPANEL_PATH, 'r') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                credentials[k.strip()] = v.strip().strip('"').strip("'")
    return credentials

def run_gatekeeper(export_dir):
    """Runs the 10-Gate audit script before deployment."""
    gatekeeper_script = WORKSPACE_ROOT / "handoff/scripts/gatekeeper.py"
    cmd = [sys.executable, str(gatekeeper_script), "--dir", str(export_dir)]
    print(f"\n[Gatekeeper] Running audit on: {export_dir}")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"[Gatekeeper FAILED] Audit failed with exit code {res.returncode}:\n{res.stdout}\n{res.stderr}")
        return False
    print("[Gatekeeper PASSED] 100% verification score across all gates.")
    return True

def deploy_to_cpanel(site_key, source_dir, env):
    """Deploys a staged static directory via FTPS using deploy-ftp.py"""
    site_conf = TARGET_SITES[site_key]
    deploy_script = WORKSPACE_ROOT / "scripts/deploy-ftp.py"
    
    # Credentials mapping
    host = env.get("CPANEL_FTP_HOST", "s688.lon1.mysecurecloudhost.com")
    user = env.get(f"CPANEL_{site_key.upper()}_USER", env.get("CPANEL_FTP_USER"))
    password = env.get(f"CPANEL_{site_key.upper()}_PASS", env.get("CPANEL_FTP_PASS"))
    port = env.get("CPANEL_FTP_PORT", "21")
    
    cmd = [
        sys.executable, str(deploy_script),
        "--host", host,
        "--user", user,
        "--password", password,
        "--port", port,
        "--source", str(source_dir),
        "--target-dir", site_conf["remote_dir"]
    ]
    
    print(f"\n[Deploying] {site_conf['domain']} from {source_dir} to {host}...")
    res = subprocess.run(cmd, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Deployment failed for {site_key}")
    print(f"[Success] {site_conf['domain']} successfully deployed.")

def main():
    parser = argparse.ArgumentParser(description="Autonomous Phased Deployment Scheduler")
    parser.add_argument("--dry-run", action="store_true", help="Simulate schedule without uploading")
    parser.add_argument("--run-phase", type=int, help="Execute a specific phase immediately (1-4)")
    args = parser.parse_args()

    env = load_cpanel_env()
    print("="*60)
    print("  AUTONOMOUS PHASED DEPLOYMENT SCHEDULER")
    print(f"  Current Time (UTC): {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"  Current Time (IST): {datetime.now(IST_TZ).strftime('%Y-%m-%d %H:%M:%S')}")
    print("="*60)

    for item in DEFAULT_SCHEDULE:
        p_num = item["phase"]
        p_name = item["name"]
        target_ist_str = item["release_time_ist"]
        target_dt = datetime.strptime(target_ist_str, "%Y-%m-%d %H:%M:%S").replace(tzinfo=IST_TZ)

        if args.run_phase and args.run_phase != p_num:
            continue

        print(f"\n>>> Checking {p_name}")
        print(f"    Scheduled Time (IST): {target_ist_str}")

        if not args.run_phase:
            now_ist = datetime.now(IST_TZ)
            wait_seconds = (target_dt - now_ist).total_seconds()
            if wait_seconds > 0:
                print(f"    Waiting {wait_seconds:.0f} seconds until scheduled release...")
                if args.dry_run:
                    print("    [Dry-run] Skipping actual wait.")
                else:
                    time.sleep(wait_seconds)

        # Execute deployment for each site
        for site_key in ["alderton", "cavendish"]:
            staged_export = item["staging_dir"] / site_key / "out"
            if not staged_export.exists():
                print(f"[ERROR] Staged export directory missing: {staged_export}")
                continue

            if not run_gatekeeper(staged_export):
                print(f"[ABORT] Gatekeeper failed for {site_key}. Halting phase deployment.")
                continue

            if args.dry_run:
                print(f"[Dry-run] Would deploy {site_key} from {staged_export}")
            else:
                deploy_to_cpanel(site_key, staged_export, env)

    print("\n[Scheduler Completed] All scheduled phases executed.")

if __name__ == '__main__':
    main()
