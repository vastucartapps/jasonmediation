# Autonomous Site Development Handoff Kit (2026 Enterprise Edition)

> **FOR CODING AGENTS & HUMAN DEVELOPERS**: This directory contains the complete, self-contained architecture, design tokens, technical specifications, compliance rules, ready-to-use component templates, and pre-launch verification scripts required to build, audit, and launch enterprise-grade web applications in **one single pass** with **zero hallucinations**, **zero visual bugs**, and **100/100 performance and health scores**.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 🚨 ABSOLUTE DEPLOYMENT LOCKDOWN (MANDATORY RULE #0)

1. **NEVER DEPLOY, SYNC, OR UPLOAD ANYTHING TO ANY SERVER WITHOUT EXPLICIT PERMISSION**:
   - You are **strictly forbidden** from uploading to cPanel (FTPS), Client VPS (SSH/Docker), or User VPS without the user explicitly stating: *"Deploy now"*, *"Upload to server"*, or *"Path is cleared for deployment"*.
   - Deploying repeatedly wastes hours, burns server quota, and risks downtime.
   - All auditing, bug-fixing, compilation, and gatekeeper testing must occur **locally** first.
2. **STRICT SERVER ISOLATION**:
   - Deployments must target **their designated respective servers only**:
     - `aldertonfamilymediation.co.uk` -> cPanel Shared Hosting (`s688.lon1.mysecurecloudhost.com`) FTPS
     - `cavendishfamilymediation.co.uk` -> cPanel Shared Hosting (`s688.lon1.mysecurecloudhost.com`) FTPS
     - `peptides-uk.org` -> Client VPS (`129.121.94.176`) Docker / Nginx
     - `trustlypharma.uk` -> Client VPS (`129.121.94.176`) Docker / Nginx
     - `vastucart.in` -> User VPS (`129.121.135.0`) Docker Swarm / Traefik / Nginx

---

## 🎯 Purpose of This Handoff Kit

This kit was engineered from hundreds of hours of production deployment, real-world bug fixes, client feedback, and algorithmic audit reports across Google Core/Spam Updates, Google Search Console, Ahrefs Site Audit, and Core Web Vitals testing.

When an autonomous coding agent is assigned to build or maintain a website in **any niche** (e.g. Legal/Mediation, Healthcare/Biotech, Local Services, Directory/Aggregator), it must ingest this entire directory and execute the work **strictly adhering to these rules**.

### 🚫 The Zero-Tolerance List (Never Make These Mistakes Again)
1. **Never deploy without explicit permission**: Premature deployment is strictly banned.
2. **Never produce horizontal scroll on mobile**: `scrollWidth` must NEVER exceed `clientWidth` on any screen width (320px to 1920px). Use `w-full max-w-*`, `overflow-x-hidden` on body, wrap tables in `overflow-x-auto`, wrap badges with `flex-wrap gap-2`.
3. **Never allow Tailwind CSS purge failure**: Shared components from packages must be indexed in `tailwind.config.ts`. Verify compiled CSS bundle size is **>= 40 KB**.
4. **Never exceed Ahrefs metadata limits**:
   - `<title>` strictly capped at **45 to 60 characters MAX** (anything >60 chars triggers Ahrefs Warning "Title too long").
   - `<meta name="description">` strictly capped at **120 to 155 characters MAX** (anything >160 chars triggers Ahrefs Warning "Meta description too long").
5. **Never output broken/incomplete Schema.org markup**:
   - Avoid standalone bare `WebApplication` that fails Google Rich Results test; nest properly or provide SoftwareApplication compliant fields.
   - Homepage must have complete `Organization` schema with `name`, `url`, `logo`, and `contactPoint`.
   - Guide/verification pages must include `Article` or `TechArticle` schema.
6. **Never allow pages with only 1 internal dofollow inlink**: Ensure utility and contact pages receive at least 2–3 dofollow inlinks from header, footer, sitemap, or contextual copy.
7. **Never generate generic AI slop or empty slots**: No gray boxes, no empty brackets `[]` or parentheses `()`, no unrendered step numbers.
8. **Never output walls of plain unstyled text**: Key takeaways and summaries must use structured executive summary cards with bold uppercase badges and bullet points.
9. **Never break Core Web Vitals**: LCP must be < 1.2s, CLS must be 0.00, INP must be < 50ms. Preload **only** the single above-the-fold hero image (`priority={true}`).
10. **Never use em-dashes (`—`) in copy**: Use standard hyphens with spaces (` - `), commas, or clean parentheses.
11. **Never render form inputs without labels**: Every `<input>`, `<select>`, `<textarea>` must have an associated `<label htmlFor="...">`.
12. **Never deploy without running the Gatekeeper**: The site is NOT ready until `python3 handoff/scripts/gatekeeper.py --dir out` returns a **100% PASS** (exit code 0).

---

## 📂 Directory Inventory & Blueprint Map

| File / Folder | Topic | Purpose |
| :--- | :--- | :--- |
| [`00-MASTER-CODING-AGENT-PROTOCOL.md`](./00-MASTER-CODING-AGENT-PROTOCOL.md) | **Execution Protocol** | Operational rules, deployment lockdown, execution phases, step-by-step agent workflow. |
| [`01-DESIGN-AND-UI-UX-SYSTEM.md`](./01-DESIGN-AND-UI-UX-SYSTEM.md) | **UI/UX & Design** | Zero horizontal scroll, Tailwind CSS >40KB bundle protection, typography, hero blueprints, form accessibility. |
| [`02-CORE-WEB-VITALS-AND-PERFORMANCE.md`](./02-CORE-WEB-VITALS-AND-PERFORMANCE.md) | **CWV & Speed** | Next.js config, 100/100 CWV, LCP unhoisting, CLS prevention, deferred Matomo/GA4, Cloudflare 520/525 prevention. |
| [`03-AHREFS-100-ZERO-ERROR-SPECIFICATION.md`](./03-AHREFS-100-ZERO-ERROR-SPECIFICATION.md) | **Ahrefs Audit** | Strict Title (45-60) & Desc (120-155) bounds, Google Rich Results schema rules, OpenGraph completeness, >=2 inlinks. |
| [`04-GOOGLE-SEARCH-CONSOLE-AND-AI-DISCOVERY.md`](./04-GOOGLE-SEARCH-CONSOLE-AND-AI-DISCOVERY.md) | **GSC & AI Bots** | V2 `/llms.txt`, IndexNow automated ping protocol, clean `sitemap.xml`, AI crawler directives in `robots.txt`. |
| [`05-NO-GBP-ENTITY-TRIANGULATION-SPEC.md`](./05-NO-GBP-ENTITY-TRIANGULATION-SPEC.md) | **Entity SEO** | Single `@graph` JSON-LD schema, Wikidata `sameAs`, 3-of-4 material gates, zero fake addresses. |
| [`06-DYNAMIC-DOM-AND-ANTI-DOORWAY-ENGINE.md`](./06-DYNAMIC-DOM-AND-ANTI-DOORWAY-ENGINE.md) | **Anti-Spam DOM** | 3 rotating wireframes by slug hash, anti-doorway 5-word shingle Jaccard similarity (< 0.50). |
| [`07-GEO-AEO-AND-CONTENT-WRITING-SOP.md`](./07-GEO-AEO-AND-CONTENT-WRITING-SOP.md) | **GEO / AEO Content** | BLUF 40-60 word direct answers, semantic HTML `<table>` elements, statutory UK legal & peptide citations, zero em-dashes. |
| [`08-HIGH-CONVERTING-CRO-ENGINE.md`](./08-HIGH-CONVERTING-CRO-ENGINE.md) | **Conversion CRO** | Mobile persistent sticky call bar, 3-step qualification form, 3-layer anti-spam shield (honeypot, timing, .htaccess lock). |
| [`09-DEPLOYMENT-AND-HOSTING-SOP.md`](./09-DEPLOYMENT-AND-HOSTING-SOP.md) | **DevOps & VPS** | Strict deployment gate, target server matrix (cPanel vs Client VPS vs User VPS), FTPS / Docker / Nginx SOPs. |
| [`10-NICHE-NEUTRAL-AI-SEARCH-AND-GEO-PIPELINE.md`](./10-NICHE-NEUTRAL-AI-SEARCH-AND-GEO-PIPELINE.md) | **AI Search & GEO Engine** | Universal multi-brand `llms.txt` standard, 3-tier source pipeline, 80/100 quality scorecard, customer utility framework, capacity model. |
| [`11-UK-FAMILY-MEDIATION-COMPLETE-IMPLEMENTATION-BLUEPRINT.md`](./11-UK-FAMILY-MEDIATION-COMPLETE-IMPLEMENTATION-BLUEPRINT.md) | **Mediation Master Blueprint** | Complete UK family mediation statutory compliance, 14 audit dimension fixes, HMCTS court directory, 13 calculators with verified data, and 4-phase deployment plan. |
| [`12-AI-DISCOVERABILITY-MENTIONS-GEO-SEO-PLAYBOOK.md`](./12-AI-DISCOVERABILITY-MENTIONS-GEO-SEO-PLAYBOOK.md) | **AI Visibility, GEO & SEO** | End-to-end engineering playbook for AI discoverability (`robots.txt`, `/llms.txt`, IndexNow), earning AI mentions/citations, Schema.org ontology safety, Ahrefs 100/100 rules, and regression post-mortems. |
| [`13-ENTERPRISE-DISASTER-RECOVERY-AND-VPS-RESTORE-SOP.md`](./13-ENTERPRISE-DISASTER-RECOVERY-AND-VPS-RESTORE-SOP.md) | **VPS DR & Restore SOP** | Enterprise atomic `releases/` + `current` symlink pipeline, read-only webroot hardening, SHA-256 tamper checks, `< 1s` rollback, and `< 30-min` bare-metal VPS rebuild SOP. |
| [`templates/`](./templates/) | **Code Templates** | Production-ready Next.js configs, Tailwind tokens, and 6 core React components. |
| [`scripts/`](./scripts/) | **Automated Auditing** | Standalone Python test harnesses: `gatekeeper.py` (10 Gates) and `crawl-verifier.py`. |

---

## ⚡ Quick Start: How an Agent Must Build / Maintain a Site

```mermaid
flowchart TD
    Step1["1. INGESTION<br/>Read handoff specs & verify server destination"] --> Step2["2. CODE & COMPILE<br/>Implement fixes / features; run pnpm build"]
    Step2 --> Step3["3. CSS BUNDLE CHECK<br/>Verify out/_next/static/css is >= 40 KB"]
    Step3 --> Step4["4. GATEKEEPER AUDIT<br/>Run python3 handoff/scripts/gatekeeper.py --dir out"]
    Step4 -->|Fails Any Gate| Step5["Fix Issues Locally & Rebuild"]
    Step5 --> Step4
    Step4 -->|100% PASS| Step6["Present Evidence to User & STOP"]
    Step6 --> Step7["AWAIT USER CLEARANCE ('Deploy now')"]
    Step7 --> Step8["Execute Deployment Strictly to Respective Server"]
```
