#!/usr/bin/env python3
"""
Restore aminoacidsupplements on VPS to exact git bf54f70 state.
Removes any rogue files added today (e.g. anti-spam.ts), syncs all source files,
rebuilds cleanly on VPS, and deploys to /var/www/aminoacidsupplements.
"""
import os
import sys
import json
import paramiko
from pathlib import Path

LOCAL_BASE = Path("/mnt/d/Jason Local Sites/mediation new/gemini/Sites/Jason/peptides/aminoacidsupplements")
REMOTE_SRC = "/var/www/aminoacidsupplements-src"
REMOTE_WEB = "/var/www/aminoacidsupplements"

def main():
    print("🚀 Connecting to VPS (129.121.94.176)...", flush=True)
    with open(".secrets/client_vps.json") as f:
        creds = json.load(f)

    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(creds["host"], port=creds.get("port", 22), username=creds["user"], password=creds["pass"])
    sftp = ssh.open_sftp()

    def remote_mkdir_p(remote_path):
        dirs = []
        p = remote_path
        while p and p != "/":
            dirs.append(p)
            p = os.path.dirname(p)
        for d in reversed(dirs):
            try:
                sftp.mkdir(d)
            except IOError:
                pass

    print("🧹 Cleaning rogue files added today on VPS...", flush=True)
    cleanup_cmd = f"rm -rf {REMOTE_SRC}/src/lib/anti-spam.ts {REMOTE_SRC}/src/lib/rate-limiter.ts {REMOTE_SRC}/src/lib"
    ssh.exec_command(cleanup_cmd)

    # Sync all files under src, public, content, and root config
    local_files = []
    for root, dirs, files in os.walk(LOCAL_BASE):
        # Skip node_modules, .next, out
        dirs[:] = [d for d in dirs if d not in ('.next', 'out', 'node_modules', '.git')]
        for file in files:
            full_p = Path(root) / file
            rel_p = full_p.relative_to(LOCAL_BASE)
            local_files.append(rel_p)

    print(f"📦 Syncing {len(local_files)} files from local git bf54f70 to {REMOTE_SRC}...", flush=True)
    for idx, rel in enumerate(local_files, 1):
        local_p = LOCAL_BASE / rel
        remote_p = f"{REMOTE_SRC}/{rel.as_posix()}"
        remote_mkdir_p(os.path.dirname(remote_p))
        sftp.put(str(local_p), remote_p)
        if idx % 20 == 0 or idx == len(local_files):
            print(f"   [{idx}/{len(local_files)}] Synced: {rel}", flush=True)

    sftp.close()

    print("\n⚙️ Rebuilding Next.js cleanly on VPS...", flush=True)
    build_deploy_cmd = f"""
cd {REMOTE_SRC} && \
rm -rf .next out && \
pnpm run build && \
rm -rf {REMOTE_WEB}/* && \
cp -r {REMOTE_SRC}/out/* {REMOTE_WEB}/ && \
cp {REMOTE_SRC}/public/ai-catalog.json {REMOTE_WEB}/ai-catalog.json 2>/dev/null || true && \
mkdir -p {REMOTE_WEB}/.well-known && \
cp {REMOTE_SRC}/public/.well-known/ai-catalog.json {REMOTE_WEB}/.well-known/ai-catalog.json 2>/dev/null || true && \
chown -R www-data:www-data {REMOTE_WEB} && \
nginx -t && systemctl reload nginx
"""
    stdin, stdout, stderr = ssh.exec_command(build_deploy_cmd)
    
    for line in stdout:
        print(line, end="", flush=True)
    for line in stderr:
        print(line, end="", flush=True)

    exit_code = stdout.channel.recv_exit_status()
    print(f"\n✅ VPS Deployment Finished with exit code: {exit_code}", flush=True)
    ssh.close()
    if exit_code != 0:
        sys.exit(exit_code)

if __name__ == "__main__":
    main()
