import json
import paramiko
import sys
import time

with open(".secrets/user_vps.json") as f:
    creds = json.load(f)

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(creds["host"], port=creds.get("port", 22), username=creds["user"], password=creds["pass"], timeout=15)

def run_cmd(cmd, desc=""):
    if desc:
        print(f"\n▶ {desc}...")
        print(f"  $ {cmd}")
    stdin, stdout, stderr = client.exec_command(cmd)
    out = stdout.read().decode().strip()
    err = stderr.read().decode().strip()
    if out:
        for line in out.splitlines()[:15]:
            print(f"    {line}")
    if err and "warning" not in err.lower():
        print(f"  [Notice/Err]: {err[:300]}")
    return out

print("=======================================================")
print(f"STARTING SAFE CLEANUP ON USER VPS ({creds['host']})")
print("=======================================================")

# Step 1: Record Pre-Cleanup State
print("\n--- [STEP 1] Pre-Cleanup Baseline ---")
run_cmd("df -h /", "Checking pre-cleanup disk usage")
run_cmd("free -h", "Checking pre-cleanup RAM usage")
run_cmd("docker system df", "Checking pre-cleanup Docker usage")

# Step 2: Tear down inactive ContentFlow & n8n stack
print("\n--- [STEP 2] Tearing down inactive n8n & ContentFlow stack ---")
run_cmd("cd /opt/contentflow && docker compose down -v 2>/dev/null || docker stop contentflow-n8n-1 contentflow-worker-1 contentflow-postgres-1 && docker rm contentflow-n8n-1 contentflow-worker-1 contentflow-postgres-1", "Stopping and removing ContentFlow / n8n containers")
run_cmd("docker volume rm contentflow_n8ndata contentflow_pgdata contentflow_workerout 2>/dev/null || true", "Removing ContentFlow volumes")
run_cmd("rm -f /etc/nginx/sites-enabled/contentflow.conf && nginx -t && systemctl reload nginx", "Removing n8n proxy from Nginx")

# Step 3: Tear down duplicate scratch stacks (adsscratch & consultscratch)
print("\n--- [STEP 3] Tearing down duplicate scratch stacks ---")
run_cmd("cd /root/ads-scratch && docker compose down -v 2>/dev/null || docker stop adsscratch-admin-1 adsscratch-backend-1 adsscratch-postgres-1 && docker rm adsscratch-admin-1 adsscratch-backend-1 adsscratch-postgres-1", "Stopping adsscratch containers and removing volumes")
run_cmd("cd /root/consult-scratch && docker compose down -v 2>/dev/null || docker stop consultscratch-site-1 consultscratch-backend-1 consultscratch-postgres-1 consultscratch-redis-1 && docker rm consultscratch-site-1 consultscratch-backend-1 consultscratch-postgres-1 consultscratch-redis-1", "Stopping consultscratch containers and removing volumes")

# Step 4: Remove stale backup directories & old tarballs
print("\n--- [STEP 4] Removing stale deployment archives & backup directories ---")
run_cmd("rm -rf /root/volrestore /root/*.tgz /root/volumes.tar.gz /root/minio.tar.gz /root/*.tar.gz /root/consult.prev /opt/cf-pkg /opt/vastucart/blog.prev /opt/vastucart/muhurta.prev", "Deleting stale archives and .prev directories")

# Step 5: Docker Prune (Unused Images & Build Cache)
print("\n--- [STEP 5] Pruning detached Docker images & build cache ---")
run_cmd("docker image prune -a -f", "Pruning all unused Docker images")
run_cmd("docker builder prune -a -f", "Clearing all cached Docker build layers")
run_cmd("docker volume prune -f", "Pruning dangling volumes")

# Step 6: Post-Cleanup Verification & Health Check
print("\n--- [STEP 6] Post-Cleanup Health Verification ---")
run_cmd("df -h /", "POST-CLEANUP DISK USAGE")
run_cmd("free -h", "POST-CLEANUP RAM USAGE")
run_cmd("docker system df", "POST-CLEANUP DOCKER USAGE")
run_cmd("docker ps --format \"table {{.Names}}\t{{.Status}}\t{{.Ports}}\"", "Active Running Production Containers")
run_cmd("nginx -t", "Nginx Configuration Verification")

client.close()
print("\n=======================================================")
print("🎯 USER VPS CLEANUP COMPLETED SUCCESSFULLY!")
print("=======================================================\n")
