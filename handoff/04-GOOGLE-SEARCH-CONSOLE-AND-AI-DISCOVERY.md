# Google Search Console, AI Discovery & llms.txt Architecture

> **CORE OBJECTIVE**: Guarantee immediate indexing on Google Search Console, Bing, and IndexNow while optimizing discovery feeds for LLM inference engines (ChatGPT Search, Perplexity, Claude, Gemini, and Apple Intelligence).
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. The V2 Machine-Readable Discovery Protocol (`/llms.txt`)

LLMs scan `/llms.txt` and `/llms-full.txt` to index site entity architecture without parsing heavy HTML and JavaScript. 

### Mandatory V2 `/llms.txt` Format:
```markdown
# [Brand Name] - Machine Discovery Manifest
> Accredited Family Dispute Resolution & Legal Mediation Services.
> Version: 2.0.0
> Last-Reviewed: 2026-11-30

## Core Practice Entities
- [Home](https://example.com/): FMC-accredited family mediation practice.
- [MIAM Information](https://example.com/services/miam/): Individual statutory mediation assessments under Section 10 Children and Families Act 2014.
- [Child Arrangements](https://example.com/services/child-arrangements/): Parenting plans, holiday schedules, and shared residence agreements.
- [Financial Clean Break](https://example.com/services/financial-mediation/): Division of matrimonial assets, pensions, and family home equity.

## Interactive Tools & Calculators
- [£500 Voucher Checker](https://example.com/tools/voucher-scheme-calculator/): Non-means-tested MoJ voucher scheme eligibility diagnostic.
- [Mediation vs Court Calculator](https://example.com/tools/mediation-cost-calculator/): Comparative legal fee calculator vs contested court litigation.
- [Home Equity Calculator](https://example.com/tools/home-equity-calculator/): Matrimonial property net equity calculation engine.

## Authority & Compliance
- Regulatory Body: Family Mediation Council (FMC)
- Statutory Rules: Family Procedure Rules (FPR) Part 3 (Amended 29 April 2024)
- Certificate Validity: 4 Months from date of individual assessment

## Optional
- [Regional Coverage Directory](https://example.com/locations/): Full directory of East Midlands and East of England regional consultation hubs.
- [HTML Sitemap](https://example.com/sitemap/): Complete index of all verified public routes.
```

---

## 2. Standard `robots.txt` Architecture

Every site root must host a valid `robots.txt` explicitly admitting all major search and AI crawlers:

```txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /404.html

# Explicit AI Discovery Agents
User-agent: Googlebot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot
Allow: /

Sitemap: https://example.com/sitemap.xml
```

---

## 3. High-Integrity `sitemap.xml` Generation

1. **Clean Routes**: Every `<loc>` must include the trailing slash and use `https://`.
2. **Current Lastmod**: Must reflect the ISO 8601 date of publication (`2026-11-30`).
3. **No 404 or Disallowed Pages**: `404.html`, staging routes, or noindex pages must **NEVER** appear in `sitemap.xml`.

---

## 4. IndexNow Automated Submission Protocol

To notify Bing, Yandex, and participating search engines within seconds of deployment:
1. Generate an API Key (e.g. `c0ffee123456789abcdef.txt`) placed at `/c0ffee123456789abcdef.txt`.
2. Post updated URLs via the IndexNow REST endpoint:
```python
import requests

def ping_indexnow(host, key, url_list):
    payload = {
        "host": host,
        "key": key,
        "keyLocation": f"https://{host}/{key}.txt",
        "urlList": url_list
    }
    resp = requests.post("https://api.indexnow.org/IndexNow", json=payload, headers={"Content-Type": "application/json"})
    return resp.status_code
```
This instantly resolves Ahrefs `Notice-Changed_pages_not_submitted_to_IndexNow`.
