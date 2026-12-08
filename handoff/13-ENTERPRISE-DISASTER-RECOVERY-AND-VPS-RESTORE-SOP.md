# 13 - Enterprise Disaster Recovery, Atomic Deployment & <30-Minute VPS Restore SOP

> **PURPOSE**: Master resilience, security, rollback, and bare-metal disaster-recovery specification for all **5 production static sites** on Client VPS (`129.121.94.176`). Engineered so a single-site bad deploy rolls back in **< 1 second**, and a **100% scorched-earth loss** (VPS wiped/hacked **and** local workstation lost) recovers cleanly in **under 30 minutes**.
> **LAST UPDATED**: December 8, 2026 - Enterprise Production Standard

---

## 1. Site-Level Architecture Overview

Every production site on Client VPS (`129.121.94.176`) runs from **immutable, read-only release folders** served via an atomic `current` symlink:

```text
/var/www/sites/<site>/
├── releases/
│   ├── 20261208-120000-400f955/   (root:www-data, dirs 0755, files 0644 - READ-ONLY to Nginx)
│   └── 20261208-130000-.../       (kept up to 5 latest releases for instant rollback)
├── manifests/
│   └── 20261208-120000-400f955.sha256  (SHA-256 of every file in release)
└── current -> /var/www/sites/<site>/releases/20261208-120000-400f955
```

### Protected Production Sites Inventory

| Site Key | Production URL | VPS Root (`current`) | Nginx Config (`scripts/nginx/`) | Source Path |
|---|---|---|---|---|
| `aldertonfamilymediation` | `https://www.aldertonfamilymediation.co.uk` | `/var/www/sites/aldertonfamilymediation/current` | `aldertonfamilymediation.conf` | `Sites/Jason/family-mediation/aldertonfamilymediation` |
| `cavendishfamilymediation` | `https://www.cavendishfamilymediation.co.uk` | `/var/www/sites/cavendishfamilymediation/current` | `cavendishfamilymediation.conf` | `Sites/Jason/family-mediation/cavendishfamilymediation` |
| `peptides-uk` | `https://peptides-uk.org` | `/var/www/sites/peptides-uk/current` | `peptides-uk.conf` | `Sites/Jason/peptides/peptides-uk` |
| `trustlypharma` | `https://trustlypharma.uk` | `/var/www/sites/trustlypharma/current` | `trustlypharma.conf` | `Sites/Jason/peptides/trustlypharma` |
| `aminoacidsupplements` | `https://aminoacidsupplements.co` | `/var/www/sites/aminoacidsupplements/current` | `aminoacidsupplements.conf` | `Sites/Jason/peptides/aminoacidsupplements` |

### Isolation & Host Hardening Layers
- **Default-Reject Catch-All (`00-default-reject.conf`):** Any bare IP (`129.121.94.176`) or unknown `Host` header receives `HTTP 404` on both HTTP and HTTPS. Test/pilot containers (`swanmediation.online` FlowCMD on `127.0.0.1:3000`) cannot leak into live client domains.
- **Read-Only Webroots (`root:www-data`, `755`/`644`):** The `nginx` (`www-data`) worker user has zero write permissions to any live HTML, JS, CSS, or asset file.
- **Host Firewall & Brute-Force Guard:** `ufw` permits strictly `22/tcp`, `80/tcp`, and `443/tcp`; `fail2ban` jails repeated failed SSH attempts (`maxretry = 5`); `2 GB` swap prevents build/container OOM.
- **Zero Auto-FTP Risk:** Legacy cPanel GitHub Actions FTP workflows are removed and replaced by `.github/workflows/build-release-bundles.yml` (verified tarballs + SHA-256 checksums only).

---

## 2. Standard Zero-Downtime Deployment (`deploy_site.py`)

Never upload files manually over FTP or overwrite live directories in place. Use:

```bash
# Deploy a pre-built, verified export (or add --build to run `pnpm build` first)
python3 scripts/vps/deploy_site.py --site aldertonfamilymediation
```

What `deploy_site.py` enforces automatically before any visitor hits the new release:
1. Confirms `index.html`, `robots.txt`, `sitemap.xml`, `404.html`, and CSS bundle `>= 40 KB` exist.
2. Runs `handoff/scripts/gatekeeper.py` on mediation sites.
3. Generates a `SHA256SUMS` manifest for every file in `out/`.
4. Extracts to `/var/www/sites/<site>/releases/<timestamp>-<git_sha>/`, locks permissions (`root:www-data`, `755`/`644`), and runs `sha256sum -c` on the VPS.
5. Atomically switches `current`, validates `nginx -t && systemctl reload nginx`, smoke-tests live HTTPS (`/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/404`, and `POST / -> 403`), and keeps the newest `5` releases.

---

## 3. Scenario A: Instant `< 1s` Rollback (Bad Commit or Failed Crash Test)

If a deploy or crash test degrades a site:

```bash
# 1. List available releases and see active target
python3 scripts/vps/rollback_site.py --site aldertonfamilymediation --list

# 2. Instantly roll back to the immediately preceding verified release (< 1s)
python3 scripts/vps/rollback_site.py --site aldertonfamilymediation

# 3. Or roll back all 5 sites at once to a specific release ID
python3 scripts/vps/rollback_site.py --site all --list
python3 scripts/vps/rollback_site.py --site cavendishfamilymediation --to <release_id>
```

Zero rebuild is required—switching the `current` symlink and reloading Nginx takes under 1 second.

---

## 4. Scenario B: Suspected Hack / Tampering Detection & Clean Wipe

If you suspect unauthorized modification on the VPS:

### Step 1: Verify File Integrity Immediately
```bash
python3 scripts/vps/rollback_site.py --site all --verify-integrity
```
This runs `sha256sum -c` directly on the VPS against each release's read-only manifest (`/var/www/sites/<site>/manifests/<active>.sha256`). Any modified, missing, or injected file fails verification cleanly.

### Step 2: Audit Nginx, Processes, & SSH Access
SSH onto `129.121.94.176` (or provision fresh per Scenario C if root compromise is suspected):
- Verify no unauthorized files in `/etc/nginx/sites-enabled/` vs `scripts/nginx/` in Git.
- Check running listeners (`ss -tulnp` — only `22`, `80`, `443` publicly; `127.0.0.1:3000` for FlowCMD) and `~/.ssh/authorized_keys`.
- If only `/var/www/sites/<site>` or config was affected and host OS is trusted: run `deploy_site.py --site all --build` (fresh immutable `releases/<id>` + clean `current`) and prune compromised release folders. **If root compromise is suspected, skip cleanup and run Scenario C on a fresh VPS immediately.**

---

## 5. Scenario C: Scorched-Earth Recovery ("VPS Wiped/Hacked + No Local PC") — **< 30 Minutes**

Assuming total loss—both the VPS and your local computer are gone, leaving only **GitHub access**, **DNS/Cloudflare login**, and a **new blank Ubuntu 24.04 VPS**:

```mermaid
flowchart LR
    T0["0-4 min: Boot blank<br/>Ubuntu 24.04 VPS"] --> T1["4-7 min: git clone +<br/>bootstrap_fresh_vps.sh"]
    T1 --> T2["7-12 min: Download GitHub<br/>Release bundles or build"]
    T2 --> T3["12-18 min: Point DNS IP +<br/>restore/issue SSL certs"]
    T3 --> T4["18-24 min: Full HTTPS<br/>348-page verification"]
```

### Exact Timed Runbook

1. **Minutes 0–4 — Provision Fresh VPS & SSH In**
   - Launch a clean Ubuntu 24.04 LTS VPS (minimum 2 vCPU / 4 GB RAM).
2. **Minutes 4–7 — Clone Private Repo**
   ```bash
   git clone https://github.com/vastucartapps/jasonmediation.git /opt/mediation-repo
   cd /opt/mediation-repo
   ```
3. **Minutes 7–11 — Obtain Verified Build Bundles**
   - **Fastest Path (~1 min):** Download the latest tagged `prod-*` release tarballs from GitHub Releases (`client-vps-static-bundles`) into `/tmp/release-bundles/`:
     ```bash
     mkdir -p /tmp/release-bundles
     gh release download <latest-prod-tag> -D /tmp/release-bundles
     ```
   - **Zero-Artifact Fallback (~3–4 min on NVMe):** Install Node 20 + `pnpm` (`corepack enable`), run `pnpm install --frozen-lockfile`, build all 5 sites locally on the VPS NVMe drive (`pnpm -C <site_dir> build`), and pack tarballs.
4. **Minutes 11–14 — Bootstrap OS, Firewall, Fail2ban, Atomic Webroots & Nginx**
   ```bash
   sudo bash scripts/vps/bootstrap_fresh_vps.sh --bundle-dir /tmp/release-bundles
   ```
   This single script automatically installs `nginx`, `certbot`, `ufw` (22/80/443), `fail2ban`, `2 GB` swap, restores all 7 Nginx vhosts + `tuning.conf` cleanly from `scripts/nginx/`, extracts all 5 sites into `/var/www/sites/<site>/releases/` (`root:www-data` read-only) with `current` symlinks, and starts Nginx with zero errors (using safe fallback SSL certs until Step 6).
5. **Minutes 14–18 — Update DNS Origin IP & Activate Trusted SSL**
   - In Cloudflare (and DNS registrar for any unproxied host), update the origin `A` records (`@` & `www`) to the new VPS IP.
   - **Option 1 (Zero Rate-Limit Wait — Recommended):** Restore your backed-up `/etc/letsencrypt/` archive from your encrypted off-VPS vault into `/etc/letsencrypt/`, re-copy clean `scripts/nginx/*.conf` into `/etc/nginx/sites-available/`, and run `nginx -t && systemctl reload nginx`.
   - **Option 2 (Vault Also Lost):** Once Cloudflare `A` records point to the new IP (set Cloudflare SSL briefly to **Full**, non-strict), run:
     ```bash
     sudo bash scripts/vps/bootstrap_fresh_vps.sh --issue-ssl
     ```
     Certbot issues fresh certificates for all 5 domains automatically and switches Nginx to canonical Let's Encrypt HTTPS.
6. **Minutes 18–23 — Full Automated Verification & Rotate Secrets**
   - Run `python3 scripts/vps/rollback_site.py --site all --verify-integrity` (when run locally from recovery admin box) or `sha256sum -c` on all 5 manifests + verify `200 OK` on `/`, `/sitemap.xml`, `/llms.txt`, and `404` on nonexistent routes across all 5 domains.
   - **Mandatory Post-Hack Hygiene:** If the previous VPS was hacked, immediately rotate: VPS SSH keys/root password, GitHub PATs, cPanel/Resend API keys, and FlowCMD DB passwords.

---

## 6. Off-VPS Encrypted Recovery Vault (What Is NOT in GitHub)

Never commit credentials or live TLS private keys to GitHub. Maintain one encrypted archive (`vps-recovery-vault.tar.gz.enc`, stored in your password manager + off-site encrypted cloud storage) refreshed whenever SSL certs change or a new secret is added:

1. `.secrets/` (`client_vps.json` + future Resend API key)
2. `/etc/letsencrypt/` (prevents Let's Encrypt `5` certs/week rate limits during crash tests)
3. `app-db-1` Postgres dump (`docker exec app-db-1 pg_dumpall -U postgres`) — protects stateful FlowCMD Sites/Banners (`swanmediation.online`)
4. `/etc/nginx/sites-available/` snapshot (redundant copy alongside `scripts/nginx/` in Git)

### Pre-Crash-Test Safety Rules
- **Verify backup first** (`ls -lh backups/`) BEFORE running destructive tests.
- **Avoid triggering Let's Encrypt repeatedly** during crash tests—back up `/etc/letsencrypt/` first (or restore it instead of calling `certbot` repeatedly on the same domain).
- **Keep `cavendishfamilymediation.co.uk` behind Cloudflare Proxy** if you want < 60-second IP failover parity across all 5 domains.
