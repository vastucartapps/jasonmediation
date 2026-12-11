#!/usr/bin/env bash
# Enterprise Bare-Metal VPS Bootstrapper for Client Static Sites
# Usage (from cloned repo root on a blank or compromised Ubuntu 22.04/24.04 VPS):
#   sudo bash scripts/vps/bootstrap_fresh_vps.sh [--bundle-dir /path/to/release-bundles] [--issue-ssl]
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
BUNDLE_DIR=""
ISSUE_SSL=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --bundle-dir) BUNDLE_DIR="$2"; shift 2 ;;
    --issue-ssl) ISSUE_SSL=true; shift ;;
    *) echo "Unknown arg: $1"; exit 1 ;;
  esac
done

echo "=== 1. Installing Base Packages (nginx, certbot, ufw, fail2ban) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq nginx certbot python3-certbot-nginx ufw fail2ban curl tar git openssl

echo "=== 2. Ensuring 2 GB Swapfile ==="
if ! swapon --show | grep -q '/swapfile'; then
  if [ ! -f /swapfile ]; then
    fallocate -l 2G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
    chmod 600 /swapfile
    mkswap /swapfile
  fi
  swapon /swapfile
  grep -q '/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "=== 3. Hardening Firewall (ufw) & Brute-Force Protection (fail2ban) ==="
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'
ufw allow 443/udp comment 'HTTP3-QUIC'
ufw --force enable

cat <<'EOF' > /etc/sysctl.d/99-vps-performance.conf
net.core.default_qdisc = fq
net.ipv4.tcp_congestion_control = bbr
net.ipv4.tcp_slow_start_after_idle = 0
net.core.somaxconn = 8192
net.ipv4.tcp_max_syn_backlog = 8192
net.ipv4.tcp_fastopen = 3
EOF
sysctl --system >/dev/null 2>&1 || true

cat <<'EOF' > /etc/fail2ban/jail.d/sshd-hardening.conf
[sshd]
enabled = true
port = ssh
filter = sshd
maxretry = 5
findtime = 10m
bantime = 1h
EOF
systemctl enable --now fail2ban
systemctl restart fail2ban

echo "=== 4. Preparing Atomic Site Directory Layout & Fallback SSL ==="
mkdir -p /var/www/certbot /etc/nginx/ssl
chmod 755 /var/www/certbot

if [ ! -f /etc/nginx/ssl/swanmediation.crt ] || [ ! -f /etc/nginx/ssl/swanmediation.key ]; then
  openssl req -x509 -nodes -days 3650 -newkey rsa:2048 \
    -keyout /etc/nginx/ssl/swanmediation.key \
    -out /etc/nginx/ssl/swanmediation.crt \
    -subj "/CN=fallback.local" >/dev/null 2>&1
  chmod 600 /etc/nginx/ssl/swanmediation.key
fi

SITES=(
  aldertonfamilymediation
  cavendishfamilymediation
  peptides-uk
  trustlypharma
  aminoacidsupplements
)

for s in "${SITES[@]}"; do
  mkdir -p "/var/www/sites/${s}/releases" "/var/www/sites/${s}/manifests"
done

echo "=== 5. Extracting Release Bundles (if provided via --bundle-dir) ==="
TS="$(date -u +%Y%m%d-%H%M%S)"
if [ -n "$BUNDLE_DIR" ]; then
  for s in "${SITES[@]}"; do
    TAR="${BUNDLE_DIR}/${s}.tar.gz"
    if [ -f "$TAR" ]; then
      REL_ID="${TS}-restore"
      REL_DIR="/var/www/sites/${s}/releases/${REL_ID}"
      rm -rf "$REL_DIR"
      mkdir -p "$REL_DIR"
      tar -xzf "$TAR" -C "$REL_DIR"
      if [ -f "${REL_DIR}/SHA256SUMS" ]; then
        mv "${REL_DIR}/SHA256SUMS" "/var/www/sites/${s}/manifests/${REL_ID}.sha256"
      else
        (cd "$REL_DIR" && find . -type f | sort | xargs sha256sum > "/var/www/sites/${s}/manifests/${REL_ID}.sha256")
      fi
      chown -R root:www-data "$REL_DIR"
      find "$REL_DIR" -type d -exec chmod 755 {} +
      find "$REL_DIR" -type f -exec chmod 644 {} +
      ln -sfn "$REL_DIR" "/var/www/sites/${s}/current"
      echo "Restored ${s} -> ${REL_ID}"
    fi
  done
fi

echo "=== 6. Installing Versioned Nginx Configurations ==="
mkdir -p /etc/nginx/snippets
cp -f "${REPO_ROOT}/scripts/nginx/snippets/security-headers.conf" /etc/nginx/snippets/security-headers.conf
cp -f "${REPO_ROOT}/scripts/nginx/tuning.conf" /etc/nginx/conf.d/tuning.conf
rm -f /etc/nginx/sites-enabled/default

install_vhost() {
  local conf_name="$1"
  local cert_dir="$2"
  local src="${REPO_ROOT}/scripts/nginx/${conf_name}"
  local dst="/etc/nginx/sites-available/${conf_name}"
  cp -f "$src" "$dst"
  if [ -n "$cert_dir" ] && [ ! -f "/etc/letsencrypt/live/${cert_dir}/fullchain.pem" ]; then
    sed -i "s|/etc/letsencrypt/live/${cert_dir}/fullchain.pem|/etc/nginx/ssl/swanmediation.crt|g" "$dst"
    sed -i "s|/etc/letsencrypt/live/${cert_dir}/privkey.pem|/etc/nginx/ssl/swanmediation.key|g" "$dst"
  fi
  ln -sf "$dst" "/etc/nginx/sites-enabled/${conf_name}"
}

install_vhost "00-default-reject.conf" ""
install_vhost "aldertonfamilymediation.conf" "www.aldertonfamilymediation.co.uk"
install_vhost "cavendishfamilymediation.conf" "www.cavendishfamilymediation.co.uk"
install_vhost "peptides-uk.conf" "peptides-uk.org"
install_vhost "trustlypharma.conf" "trustlypharma.uk"
install_vhost "aminoacidsupplements.conf" "aminoacidsupplements.co"

nginx -t
systemctl enable --now nginx
systemctl reload nginx

if [ "$ISSUE_SSL" = true ]; then
  echo "=== 7. Issuing Let's Encrypt Certificates ==="
  issue_cert() {
    local conf_name="$1"
    local cert_dir="$2"
    shift 2
    local flags=()
    for d in "$@"; do flags+=(-d "$d"); done
    certbot certonly --webroot -w /var/www/certbot "${flags[@]}" --non-interactive --agree-tos --register-unsafely-without-email
    cp -f "${REPO_ROOT}/scripts/nginx/${conf_name}" "/etc/nginx/sites-available/${conf_name}"
  }
  issue_cert "aldertonfamilymediation.conf" "www.aldertonfamilymediation.co.uk" "www.aldertonfamilymediation.co.uk" "aldertonfamilymediation.co.uk"
  issue_cert "cavendishfamilymediation.conf" "www.cavendishfamilymediation.co.uk" "www.cavendishfamilymediation.co.uk" "cavendishfamilymediation.co.uk"
  issue_cert "peptides-uk.conf" "peptides-uk.org" "peptides-uk.org" "www.peptides-uk.org"
  issue_cert "trustlypharma.conf" "trustlypharma.uk" "trustlypharma.uk" "www.trustlypharma.uk"
  issue_cert "aminoacidsupplements.conf" "aminoacidsupplements.co" "aminoacidsupplements.co" "www.aminoacidsupplements.co"
  nginx -t && systemctl reload nginx
fi

echo "=== BOOTSTRAP COMPLETE ==="
