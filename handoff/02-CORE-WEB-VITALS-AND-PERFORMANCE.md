# Core Web Vitals & Performance Engineering (100/100 Benchmark)

> **CORE MANDATE**: Every website must achieve a **100/100 score on Google Lighthouse** for Performance, Accessibility, Best Practices, and SEO on both Desktop and Mobile viewports.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. The 3 Core Web Vitals & How We Enforce Perfection

| Metric | Target | Root Cause of Failure | Mandatory Architectural Fix |
| :--- | :--- | :--- | :--- |
| **LCP** (Largest Contentful Paint) | **< 1.2s** | Hoisting 10 below-the-fold blog images into `<head>` preloads; uncompressed hero images; slow TTFB. | Preload **ONLY** the single above-the-fold hero image (`priority={true}`). Enforce WebP format. |
| **CLS** (Cumulative Layout Shift) | **0.00** | Images and embeds rendered without explicit `width` and `height`. | Explicit dimensions on every `<img>` + Tailwind `aspect-video` containers. |
| **INP** (Interaction to Next Paint) | **< 50ms** | Third-party analytics scripts (Matomo, GA4) blocking the browser main thread during initial parse. | Defer all tracking scripts via `requestIdleCallback` after `window.addEventListener('load')`. |

---

## 2. Next.js 15+ Production Configuration (`next.config.ts`)

Every static Next.js project must use this exact baseline configuration:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enforces clean static export for Apache, Nginx, or Cloudflare
  output: 'export',

  // Enforces trailing slashes on all routes (/about/ instead of /about)
  // This eliminates 301 redirect hops on static web servers
  trailingSlash: true,

  // Generates first-party source maps in production (HTTP 200 for .js.map)
  // Essential for Google DevTools and Ahrefs diagnostic health
  productionBrowserSourceMaps: true,

  // Required for static HTML export
  images: {
    unoptimized: true,
  },

  // Enables Brotli and Gzip compression
  compress: true,

  // Disables the 'X-Powered-By: Next.js' header for security compliance
  poweredByHeader: false,

  // Strips console.log in production builds while preserving console.error
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
};

export default nextConfig;
```

---

## 3. Preventing Cloudflare 520 / 525 Errors & Static Chunk Drops

During high-concurrency Ahrefs or Googlebot crawls, poorly configured origins fail with **HTTP 520 (Web server returns unknown error)** or **HTTP 525 (SSL handshake failed)** on static JavaScript chunks (e.g., `_next/static/chunks/app/layout-*.js`). This immediately causes Ahrefs to report:
- `Error-5XX_page`
- `Error-JavaScript_broken`
- `Error-Page_has_broken_JavaScript` (flagging dozens of pages)

### The 4 Preventative Defenses:

1. **Immutable Edge Caching for Static Chunks**:
   In Nginx or `.htaccess`, static assets with hashed filenames must be aggressively cached so Cloudflare serves them directly from edge cache without hitting origin:
   ```nginx
   # Nginx Configuration
   location ~* \.(webp|png|jpg|jpeg|svg|ico|css|js|woff2)$ {
       expires 1y;
       add_header Cache-Control "public, max-age=31536000, immutable";
       access_log off;
   }
   ```
   ```apache
   # Apache / cPanel .htaccess Configuration
   <IfModule mod_expires.c>
       ExpiresActive On
       ExpiresByType application/javascript "access plus 1 year"
       ExpiresByType text/css "access plus 1 year"
       ExpiresByType image/webp "access plus 1 year"
   </IfModule>
   <IfModule mod_headers.c>
       <FilesMatch "\.(js|css|webp|png|jpg|svg|woff2)$">
           Header set Cache-Control "public, max-age=31536000, immutable"
       </FilesMatch>
   </IfModule>
   ```

2. **Cloudflare SSL Handshake Stability (Fixing HTTP 525)**:
   - On the origin VPS, ensure Let's Encrypt certificates are valid, unexpired, and configured with TLSv1.2 and TLSv1.3.
   - In Cloudflare SSL/TLS settings, set mode to **Full (Strict)** or **Full**, never Flexible.
   - Ensure origin cipher suites include modern ECDHE ciphers.

3. **HTTP Keepalive & Connection Pools (Fixing HTTP 520)**:
   When hundreds of parallel requests hit the origin during a crawl, Apache or Nginx worker connections can exhaust:
   - In Nginx:
     ```nginx
     keepalive_timeout 65;
     keepalive_requests 1000;
     proxy_connect_timeout 60s;
     proxy_read_timeout 60s;
     proxy_send_timeout 60s;
     ```

4. **Pre-Warming Crawled Routes**:
   Before initiating an Ahrefs crawl or requesting Google re-indexing, execute a local crawler script to pre-warm all static routes and Cloudflare edge caches:
   ```bash
   python3 handoff/scripts/crawl-verifier.py --url https://example.com/
   ```

---

## 4. The LCP & Preload Hoisting Directive (Zero AI Mistakes)

### ❌ The Common AI Failure Mode:
Many AI coding tools inject `priority={true}` or `<link rel="preload" as="image">` on **every single image component** across the page (blog card thumbnails, partner logos, author avatars). As a result:
- The browser downloads 15 heavy images before downloading critical CSS and JavaScript.
- LCP degrades from 0.8s to 4.2s (failing Core Web Vitals).

### ✅ The Strict Preload Standard:
1. **Above-the-Fold Hero Image ONLY**: Exactly **one** image per page may have `priority={true}` or `fetchPriority="high"`.
2. **All Other Images**: Every other image on the page **MUST** use:
   ```html
   <img 
     src="/images/case-study.webp" 
     alt="Descriptive caption" 
     width="600" 
     height="338" 
     loading="lazy" 
     decoding="async" 
     class="w-full h-auto aspect-video object-cover" 
   />
   ```
3. In Next.js:
   ```tsx
   // Above the fold (Hero):
   <Image src="/images/hero.webp" alt="Hero banner" width={1200} height={675} priority />

   // Below the fold (All other images):
   <Image src="/images/diagram.webp" alt="Diagram" width={800} height={450} loading="lazy" />
   ```

---

## 5. Zero Main-Thread Blocking Analytics (Matomo / GA4)

Analytics and telemetry scripts must **NEVER** run during initial DOM evaluation. They must be deferred until the browser is idle:

```tsx
'use client';

import React, { useEffect } from 'react';

interface MatomoProps {
  siteId: string;
  baseUrl: string;
}

export const MatomoTracker: React.FC<MatomoProps> = ({ siteId, baseUrl }) => {
  useEffect(() => {
    if (!siteId || !baseUrl) return;

    const initMatomo = () => {
      // @ts-ignore
      window._paq = window._paq || [];
      // @ts-ignore
      const _paq = window._paq;
      _paq.push(['trackPageView']);
      _paq.push(['enableLinkTracking']);

      const u = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
      _paq.push(['setTrackerUrl', `${u}matomo.php`]);
      _paq.push(['setSiteId', siteId]);

      const d = document;
      const g = d.createElement('script');
      const s = d.getElementsByTagName('script')[0];
      g.async = true;
      g.defer = true;
      g.src = `${u}matomo.js`;
      if (s && s.parentNode) {
        s.parentNode.insertBefore(g, s);
      }
    };

    // Defer execution until after the load event and during browser idle time
    if ('requestIdleCallback' in window) {
      // @ts-ignore
      window.requestIdleCallback(() => initMatomo(), { timeout: 3000 });
    } else {
      window.addEventListener('load', () => setTimeout(initMatomo, 1500));
    }
  }, [siteId, baseUrl]);

  return null;
};
```
