# Deployment & Hosting SOP: Zero-Downtime Live Production

> **🚨 MANDATORY OPERATIONAL DIRECTIVE: ABSOLUTE DEPLOYMENT LOCKDOWN**
> 1. **DO NOT DEPLOY, UPLOAD, OR SYNC ANYTHING WITHOUT EXPLICIT USER PERMISSION.**
> 2. Premature deployments cost time, cause downtime, burn quota, and interrupt live traffic.
> 3. All coding, compiling, testing, and Gatekeeper audits must be 100% completed and verified locally first.
> 4. Only when the user explicitly clears the path (*"Deploy now"*, *"Upload to server"*, *"Approved for deployment"*) may an agent execute any upload.
> 5. Deployments must target **their respective designated servers only**.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. Multi-Server Target Architecture & Allocation Matrix

Every website in this portfolio has a strictly dedicated hosting destination. Never deploy a site to the wrong environment:

```mermaid
graph TD
    Sites["Website Monorepo"]
    
    Sites --> CPanel["cPanel Cloud Hosting<br/>Host: s688.lon1.mysecurecloudhost.com<br/>Protocol: FTPS (Explicit TLS, Port 21)<br/>Credentials: .secrets/.env.cpanel"]
    CPanel --> S1["aldertonfamilymediation.co.uk"]
    CPanel --> S2["cavendishfamilymediation.co.uk"]
    
    Sites --> ClientVPS["Client Dedicated VPS<br/>Host: 129.121.94.176<br/>Protocol: SSH / Docker / Nginx<br/>Credentials: .secrets/client_vps.json"]
    ClientVPS --> S3["peptides-uk.org"]
    ClientVPS --> S4["trustlypharma.uk"]
    ClientVPS --> S5["aminoacidsupplements.co"]
    
    Sites --> UserVPS["User Dedicated VPS<br/>Host: 129.121.135.0<br/>Protocol: SSH / Docker Swarm / Nginx<br/>Credentials: .secrets/user_vps.json"]
    UserVPS --> S6["vastucart.in & Astro Engines"]
```

---

## 2. Environment A: cPanel Shared Hosting Deployment (FTPS)

Applies to: **Alderton Family Mediation** and **Cavendish Family Mediation**.

### Pre-Deployment Checklist (Local Machine):
1. Compile static Next.js export:
   ```bash
   pnpm build
   ```
2. Verify CSS bundle size in `out/_next/static/css/` is **>= 40 KB** (Tailwind purge check).
3. Run Gatekeeper audit:
   ```bash
   python3 handoff/scripts/gatekeeper.py --dir out
   ```
4. Verify `.htaccess` file exists in `out/` with:
   - Trailing slash redirect enforcement.
   - HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy headers.
   - Long-lived cache control (`max-age=31536000, immutable`) for static assets.
   - Direct `POST` referer security lock.

### Automated FTPS Upload Script:
Deployments are performed via Python `ftplib` with `FTP_TLS` connecting to port 21:
```python
import ftplib
import os
import ssl

class ReusedSslSocket(ssl.SSLSocket):
    def unwrap(self):
        pass

class CustomFTP_TLS(ftplib.FTP_TLS):
    """Reuses SSL session to prevent cPanel FTPS 425 data connection errors."""
    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._cnx:
            conn = self.context.wrap_socket(conn, server_hostname=self.host,
                                             session=self.sock.session)
        return conn, size

def deploy_to_cpanel(local_dir, remote_path, host, user, passwd):
    ftps = CustomFTP_TLS()
    ftps.connect(host, 21, timeout=30)
    ftps.auth()
    ftps.prot_p()
    ftps.login(user, passwd)
    print(f"✅ Connected to cPanel FTPS: {host}")
    # Sync files from local_dir to remote_path...
    ftps.quit()
```

---

## 3. Environment B: Client VPS Deployment (Docker / Nginx)

Applies to: **Peptides UK**, **Trustly Pharma**, and **Amino Acid Supplements**.

### Architecture:
- Host: `129.121.94.176` (Root SSH access via `.secrets/client_vps.json`).
- Reverse Proxy: Host-level Nginx with Let's Encrypt SSL certificates.
- Containers: Dockerized Next.js Node runtime or static Nginx containers managed via Docker Compose in `/root/`.

### Hardened Nginx Host Configuration:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name example.com www.example.com;

    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Mandatory Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Keep-Alive buffers to prevent Cloudflare 520 timeouts
    keepalive_timeout 65;
    keepalive_requests 1000;

    # Static Assets Long-Term Caching
    location ~* \.(webp|png|jpg|jpeg|svg|ico|css|js|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 60s;
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
    }
}
```

---

## 4. Post-Deployment Double-Assurance Crawl & Verification

Once user permission is granted and upload completes, immediately run the live crawler:

```bash
python3 handoff/scripts/crawl-verifier.py --url https://example.com/
```

Verify the following 6 production conditions:
- [ ] **HTTP 200** returned on all crawled routes.
- [ ] **0 Internal 3xx redirects** across internal navigation links.
- [ ] **0 Internal 4xx/5xx errors** (zero broken links, zero 520/525 chunk errors).
- [ ] **CSS bundle size >= 40 KB** loaded in browser.
- [ ] **HSTS & security headers** present in response headers.
- [ ] **IndexNow ping submitted** for updated routes.
