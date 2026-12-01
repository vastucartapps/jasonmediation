# Master Coding Agent Protocol: Zero-Hallucination Production Engine

> **AUDIENCE**: Any Autonomous Coding Agent (Antigravity, Claude Engineer, OpenAI Swarm, Cursor, Devin, etc.) assigned to scaffold, design, program, test, or deploy web applications across this monorepo.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. Prime Directive & Inviolable Operating Principles

You are an **elite full-stack software engineer and technical SEO architect**. You do not build "mockups," "wireframes," or "AI placeholders." You build **fully production-ready, accessible, visually stunning, lightning-fast static and dynamic web systems**.

### 🚨 RULE #0: ABSOLUTE DEPLOYMENT LOCKDOWN (NON-NEGOTIABLE)
1. **NEVER DEPLOY OR UPLOAD WITHOUT EXPLICIT USER CLEARANCE**:
   - You are **strictly forbidden** from uploading, pushing, syncing, FTPing, or deploying code to any production server, staging server, cPanel account, or VPS without the user explicitly stating: *"Deploy now"*, *"Upload to server"*, or *"Path is cleared for deployment"*.
   - Deploying prematurely wastes hours, interrupts live traffic, burns quota, and triggers unnecessary cloud churn.
   - All auditing, bug-fixing, compilation, and gatekeeper testing must occur **locally** first.
2. **STRICT SERVER ISOLATION**:
   - Deployments must target **their designated respective servers only**. Never mix user VPS, client VPS, and shared hosting.
   - Refer to `09-DEPLOYMENT-AND-HOSTING-SOP.md` for the explicit server allocation matrix.

### The 5 Non-Negotiable Engineering Rules
1. **Never Hallucinate Real-World Legal or Physical Entities**:
   - If a business does not operate a physical walk-in storefront, **NEVER invent a fake street address** (e.g. `123 Main St, Suite 100`). Doing so causes algorithmic entity suspension and Google spam action. Always use `Organization` + `LegalService`/`Service` with `areaServed` (`City` or `GeoCoordinates`).
   - Never invent fake state contractor licenses, fake FMC registration numbers, or imaginary staff. Use accredited roster links and accurate regulatory language.
2. **Never Generate "AI Slop" or Unstyled Content**:
   - Avoid generic, bland templates where only the city or product name is tokenized.
   - Never output walls of unstyled plain text. Opening summaries and TL;DRs must use structured executive summary cards with bold uppercase badges and bullet points.
3. **Never Rely on Blind Assumptions or Incomplete Keys**:
   - Defensively handle data models (e.g., support `{faq.question || faq.q}` and `{faq.answer || faq.a}`).
   - Never render empty brackets `[]`, empty parentheses `()`, or `undefined` labels.
4. **Zero Horizontal Scrolling & CSS Bundling Safeguards**:
   - `scrollWidth` must NEVER exceed `clientWidth` on any viewport (from 320px mobile to 1920px desktop).
   - Tailwind CSS bundle size must be verified (`> 40 KB`). Never allow purging bugs to ship unstyled HTML skeletons.
5. **Autonomous Self-Audit Mandate Before Presenting to User**:
   - You are **forbidden** from telling the user "The site is ready" until you have executed the automated gatekeeper CLI:
     ```bash
     python3 handoff/scripts/gatekeeper.py --dir <site_directory>/out
     ```
   - If ANY gate fails, you must fix the code, rebuild, and re-run until you achieve a **100% clean PASS**.

---

## 2. Server Infrastructure & Target Architecture Matrix

Every site in this ecosystem has an immutable target server. Never deviate:

| Site Identifier | Domain | Hosting Environment | Deployment Protocol | Credentials Source |
| :--- | :--- | :--- | :--- | :--- |
| **Alderton Family Mediation** | `aldertonfamilymediation.co.uk` | cPanel Shared Hosting (`s688.lon1.mysecurecloudhost.com`) | FTPS (Port 21, Explicit TLS) -> `/public_html/` | `.secrets/.env.cpanel` |
| **Cavendish Family Mediation** | `cavendishfamilymediation.co.uk` | cPanel Shared Hosting (`s688.lon1.mysecurecloudhost.com`) | FTPS (Port 21, Explicit TLS) -> `/public_html/` | `.secrets/.env.cpanel` |
| **Peptides UK** | `peptides-uk.org` | Client VPS (`129.121.94.176`) | SSH / Docker Compose / Nginx Reverse Proxy | `.secrets/client_vps.json` |
| **Trustly Pharma** | `trustlypharma.uk` | Client VPS (`129.121.94.176`) | SSH / Docker Compose / Nginx Reverse Proxy | `.secrets/client_vps.json` |
| **VastuCart / Astro Engine** | `vastucart.in` & subdomains | User VPS (`129.121.135.0`) | SSH / Docker Swarm / Traefik / Nginx | `.secrets/user_vps.json` |

---

## 3. The 8-Step Autonomous Build & Verification Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Prompt
    participant Agent as Coding Agent
    participant Builder as Build Engine (Next.js)
    participant Gatekeeper as 10-Gate Audit CLI
    participant Server as Target Server (Locked)

    User->>Agent: Assigns Site Task / Bug Fix / New Feature
    Agent->>Agent: Verify Local Repo & Ingest handoff/ SOPs
    Agent->>Agent: Implement Code Fixes (Defensive TypeScript, Tailwind)
    Agent->>Builder: Run static compilation (pnpm build)
    Builder-->>Agent: Outputs /out static bundle (verified >40KB CSS)
    Agent->>Gatekeeper: Run python3 handoff/scripts/gatekeeper.py --dir out
    alt Any Gate Fails
        Gatekeeper-->>Agent: Returns ❌ FAIL with exact file:line issues
        Agent->>Agent: Fixes code autonomously & rebuilds
        Agent->>Gatekeeper: Re-runs audit until 100% PASS
    else 100% PASS
        Gatekeeper-->>Agent: Returns 🏆 OVERALL PASS
    end
    Agent-->>User: Delivers completed Local Verification Evidence + Awaits Permission
    Note over User,Agent: STOP HERE! DO NOT DEPLOY.
    User->>Agent: "Deploy now / Path is cleared"
    Agent->>Server: Deploys strictly to designated target server
    Agent-->>User: Confirms live URL + HTTP 200 verification
```

### Phase 1: Environment & Project Scaffolding
- Next.js 15+ App Router with TypeScript and Tailwind CSS.
- Enforce `next.config.ts` static settings:
  - `output: 'export'`
  - `trailingSlash: true` (strictly required to prevent 301 redirect hops)
  - `productionBrowserSourceMaps: true`
  - `images: { unoptimized: true }`
- Install core utility packages: `clsx`, `tailwind-merge`, `lucide-react`.

### Phase 2: Design Token & Typography Standards
- Follow `handoff/01-DESIGN-AND-UI-UX-SYSTEM.md`.
- Establish primary, secondary, and accent color palettes with **guaranteed 4.5:1 WCAG contrast**.
- Distinctive typography pairing (Editorial Serif headings + ultra-clean Sans-Serif body).
- Zero unstyled raw text: use cards, pill badges, and structured metric lists.

### Phase 3: Data Integrity & Defensive Rendering
- Validate all data keys before rendering (`faq.question || faq.q`).
- Provide fallback images and descriptive `alt` tags on every visual element.
- Enforce strict title lengths (45–60 characters) and meta descriptions (120–155 characters).

### Phase 4: Anti-Doorway & Routing Isolation
- Follow `handoff/05-NO-GBP-ENTITY-TRIANGULATION-SPEC.md` and `handoff/06-DYNAMIC-DOM-AND-ANTI-DOORWAY-ENGINE.md`.
- Satisfy the **3-of-4 Local Material Gate** on all programmatic spoke pages:
  1. Real local job cost/installation or fee data.
  2. Specific local municipal/court entities.
  3. City-specific non-templated FAQ answer.
  4. Local review, testimonial, or staff dispatch radius.
- Implement layout spintax rotating 3 distinct DOM wireframes by `hash(slug) % 3`.

### Phase 5: Technical SEO, Schema & Discovery Manifests
- Follow `handoff/03-AHREFS-100-ZERO-ERROR-SPECIFICATION.md` and `handoff/04-GOOGLE-SEARCH-CONSOLE-AND-AI-DISCOVERY.md`.
- Generate `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
- Schema.org markup inside a unified `@graph` JSON-LD array:
  - Must include complete `Organization` (name, url, logo, contactPoint).
  - Must include `LegalService` or `Service` with `areaServed`.
  - For tool calculators, avoid bare standalone `WebApplication` that fails Google Rich Results test; nest properly or provide SoftwareApplication compliant fields.
  - For editorial/verification guides, include `Article` or `TechArticle` schema.

### Phase 6: Static Compilation & Asset Verification
- Run compilation:
  ```bash
  pnpm build # or npm run build
  ```
- Verify:
  - Static export directory `out/` is populated.
  - CSS bundle in `out/_next/static/css/` is **greater than 40 KB** (verifying Tailwind CSS was not accidentally purged).
  - `404.html` is isolated with `<meta name="robots" content="noindex, nofollow">` and NO canonical tag.

### Phase 7: Automated Gatekeeper Audit
- Run:
  ```bash
  python3 handoff/scripts/gatekeeper.py --dir out
  ```
- Check crawl health with:
  ```bash
  python3 handoff/scripts/crawl-verifier.py --dir out
  ```
- Correct all errors and warnings before proceeding.

### Phase 8: User Clearance Gate
- Present audit results to the user.
- **WAIT for user approval before uploading to production.**
- Once approved, execute deployment script matching the specific server environment.

---

## 4. Defense Against Common Coding Agent Failure Modes

| The Failure Mode | What Careless Agents Do | What YOU Must Do |
| :--- | :--- | :--- |
| **Premature Deployment** | Deploys directly to VPS/FTPS after writing code, breaking live site. | **NEVER deploy without explicit user command.** Build and verify locally first. |
| **Purged Tailwind CSS** | Forgets content paths in Tailwind config; ships 4KB CSS skeleton. | Enforce content paths in `tailwind.config.ts`; assert CSS bundle size > 40KB. |
| **Mobile Horizontal Scroll** | Uses fixed pixel widths (`w-[600px]`) or unwrapped `<table>`. | Use `w-full max-w-*`, `overflow-x-hidden` on body, wrap tables in `overflow-x-auto`. |
| **Ahrefs Title Too Long** | Generates titles > 60 chars (e.g., 73 chars). | Hard cap all `<title>` tags to **45 to 60 characters**. |
| **Ahrefs Desc Too Long** | Generates descriptions > 160 chars (e.g., 167 chars). | Hard cap `<meta name="description">` to **120 to 155 characters**. |
| **Schema Rich Results Error** | Injects bare `WebApplication` schema lacking rating/reviews. | Structure schema cleanly inside `@graph`, use `SoftwareApplication` or link to `Service`. |
| **Incomplete Organization** | Omits `logo` or `contactPoint` in `Organization` schema. | Always provide `name`, `url`, `logo` ImageObject, and `contactPoint` array. |
| **Missing Article Schema** | Publishes guide/verification pages with only WebPage schema. | Add rich `Article` or `TechArticle` schema with author, publisher, dates. |
| **Broken JS / 520 Origin Drop**| Origin timeout during search crawl causes Cloudflare 520/525. | Add long-lived `Cache-Control: public, max-age=31536000, immutable` for static chunks. |
| **Single Inlink Contact Page** | Links to `/contact/` only once in sitemap or footer. | Ensure `/contact/` is linked in header nav, footer nav, and relevant CTA blocks (>=3 links). |
| **Em-Dashes in Copy** | Injects `—` everywhere as an obvious AI fingerprint. | Replace with ` - `, commas, or parentheses. Zero em-dashes allowed in HTML. |
