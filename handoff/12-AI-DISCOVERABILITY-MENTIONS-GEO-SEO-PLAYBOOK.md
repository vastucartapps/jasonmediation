# 12 - AI Discoverability, AI Mentions, GEO & Technical SEO Enterprise Playbook

> **PURPOSE**: Master reference manual governing how websites across this architecture achieve high AI search discoverability (**ChatGPT Search, Perplexity, Claude, Gemini, Google AI Overviews, Copilot**), earn recurring **brand mentions & citations**, pass **Ahrefs 100/100** health audits, and validate with **zero Schema.org or Google Rich Results errors**.
> **SCOPE**: Niche-neutral engineering principles illustrated with verified production post-mortems from the UK Family Mediation portfolio (`aldertonfamilymediation.co.uk` & `cavendishfamilymediation.co.uk`).
> **LAST UPDATED**: December 4, 2026 - Production Standard

---

## 1. Executive Mental Model: Search Engines vs. AI Answer Engines

Classic search engines rank documents using crawlability, topical relevance, internal link equity, and domain authority. **Generative Engine Optimization (GEO)** and AI answer engines go two steps further: they **chunk** rendered HTML into concise passages, **ground** factual claims against primary sources, evaluate **entity trust**, and decide *which domain to name or cite* in synthesized answers.

```mermaid
flowchart LR
    A["1. Discovery Layer<br/>robots.txt, sitemap.xml,<br/>IndexNow, /llms.txt"] --> B["2. Crawl & Extraction<br/>Pre-rendered HTML,<br/>Tables, JSON-LD Graph"]
    B --> C["3. Trust & Entity Gate<br/>Schema.org Ontology,<br/>Rich Results, Verifiable IDs"]
    C --> D["4. GEO Synthesis & Mentions<br/>BLUF Capsules, 3-Tier Research,<br/>Unique Utility Tools"]
```

A smaller domain with crisp, source-grounded, schema-valid pages routinely earns direct AI platform citations over larger legacy sites because LLMs discard generic paraphrased fluff as uninformative consensus noise.

---

## 2. Pillar I: AI Discoverability & Crawl Infrastructure

AI platforms rely on live search indexes (Google, Bing, Brave) plus direct AI user-agents. If crawlers are blocked, fed client-only JS shells, or pointed at 403/404 URLs, discoverability fails at step one.

### 2.1 Explicit `robots.txt` Directives
Every production domain must serve `https://www.domain.tld/robots.txt` (`text/plain; charset=utf-8`) explicitly allowing search and AI retrieval crawlers while blocking internal framework paths:

```txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /404.html

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

Sitemap: https://www.domain.tld/sitemap.xml
```

### 2.2 Static Pre-Rendered HTML Mandate
- AI fetchers and fast RAG retrievers frequently skip heavy JavaScript execution.
- Every indexable page—including interactive calculator guides, worked examples, methodology tables, FAQ accordions, and `<script type="application/ld+json">`—MUST exist in static build HTML (`out/**/index.html`).
- Never gate core factual explanations behind client-side fetch calls or unrendered tabs.

### 2.3 Machine-Readable `/llms.txt` (V2 Standard)
Served at `/llms.txt` (`Content-Type: text/plain; charset=utf-8`, `Cache-Control: public, max-age=86400`):

1. **Zero Mojibake & Pure ASCII Safety**:
   - Normalize smart punctuation (`'`, `"`, `-`) and express currency cleanly (`GBP 500` or verified UTF-8 `£500` stripped of Windows-1252 corruption). Run automated byte checks (`ord(c) > 127` count = `0` when strict ASCII mode is used).
2. **Header Freshness & Entity Disclosure**:
   - Include `> Last-Reviewed: DD-MM-YYYY`.
   - State exact business model clearly (e.g., mediator-connecting introducer vs law firm; remote video & consultation rooms vs permanently staffed branch offices).
3. **Direct AI Answer Capsule Block (40-70 Words Each)**:
   - Include 6-8 high-intent Q&As directly inside `/llms.txt` formatted concisely for immediate extraction, each pairing a factual answer with its canonical URL on the site.
4. **No Phantom URLs or Token Bloat**:
   - **Rule:** NEVER advertise any URL in `/llms.txt` unless a real `index.html` static page exists for it (missing `/locations/{county}/index.html` directories cause Apache `Options -Indexes` to return `HTTP 403 Forbidden`).
   - Do NOT list 48-200 near-identical town/service permutations as flat bullet spam; summarize granular service URLs with a parametric URI template under `## Optional`:
     ```markdown
     ## Optional Practice Hubs & Regional Service Deep Links
     - County Overview Hubs: `https://www.domain.tld/locations/{county-slug}/`
     - Local Town Catchment Hubs: `https://www.domain.tld/locations/{county-slug}/{town-slug}/`
     - Statutory Service Pathways: `https://www.domain.tld/locations/{county-slug}/{town-slug}/{service-slug}/`
     ```

### 2.4 Sitemap Integrity & Instant IndexNow Discovery
- `sitemap.xml` MUST contain ONLY canonical `200 OK` HTTPS URLs with consistent trailing slashes (matching `<link rel="canonical">`), zero `301`/`302` URLs, zero `404`s, and zero `noindex` routes (`/404.html`).
- Host the IndexNow key verification file (`/<key>.txt`) at root and automate submission immediately after deployment using the deployed phase's exact `out/sitemap.xml`:
  - `node scripts/submit-indexnow.js --phase <N>` -> must verify `HTTP 200` / `202` per domain so Ahrefs `Changed pages not submitted to IndexNow` clears cleanly.

---

## 3. Pillar II: Generative Engine Optimization (GEO) & AI Mentions

Getting crawled is necessary; getting **named and cited** inside ChatGPT, Perplexity, Gemini, and Google AI Overviews requires structuring knowledge so answer engines treat the site as primary evidence rather than derivative copy.

### 3.1 The 4 High-Lift On-Page GEO Signals
Grounded in empirical GEO research (statistical density, direct answers, structured tables, authoritative citations):

| GEO Signal | Implementation Rule | Why LLMs Prioritize It |
|---|---|---|
| **BLUF Capsules (40-60w)** | Place a concise, self-contained factual answer immediately under every key `<h2>` question—zero throat-clearing intros | Over 40% of grounded RAG chunks pull directly from the first 100 tokens beneath section headings |
| **Statistical & Procedural Density** | Embed exact figures, timeframes, statutory section numbers, form page numbers, and postcode/court names | Quantified specifics differentiate primary reference pages from generic narrative summaries |
| **Semantic HTML `<table>`** | Include mobile-safe `overflow-x-auto` `<table>` benchmarks (fee bands, process timelines, court routing, legal comparisons) | Markdown/HTML tables parse cleanly into structured key-value facts with near-zero extraction ambiguity |
| **3-Tier Primary Citations** | Link and attribute across Tier 1 (Statutes/`GOV.UK`), Tier 2 (Nuffield FJO, Cafcass, ONS), and Tier 3 (Regional practice/court realities) | Corroborated claims cross-check cleanly against LLM parametric knowledge without hallucination risk |

### 3.2 Building Off-Site & Cross-Signal AI Mentions
AI models evaluate **off-site corroboration** alongside on-page quality when deciding whether a brand deserves a direct mention:
1. **Verifiable Registry Alignment**: Publish named practitioners/principals alongside real registry identifiers (e.g., individual FMCA numbers, Companies House entity number, ICO data controller number) so AI systems can match site claims against public registers.
2. **Zero Unverified Superlatives or Fake Social Proof**: Claims like `"Premier"`, `"93% success rate"`, or fabricated `"4.9/5 (48 reviews)"` schema hurt trust filters and violate advertising/regulatory compliance. Use concrete process metrics instead.
3. **Calculator & Utility Linkability**: Interactive, zero-data-retention client tools (cost comparators, voucher diagnostics, home equity splitters, BIFF communication helpers) paired with full worked scenarios attract organic mentions, bookmarks, and referral citations across forums, guidance hubs, and AI tool directories.
4. **Multi-Brand Differentiation Matrix**: When operating multiple niche properties, assign each domain distinct editorial voice, topic focus, and regional footprint so sites never compete against or paraphrase one another.

### 3.3 Anti-AI-Footprint & Anti-Doorway Engineering
Search crawlers (Ahrefs AI content flags) and Google Helpful Content / Doorway classifiers penalize repetitive structural footprints:
- **Sanitize Boilerplate Labels**: Never repeat identical AI-telltale labels (`"Key Dilemma Addressed:"`, `"Access {X} Practice Guide"`, `"Executive Summary & Legal Position"`) verbatim across high-density hub cards.
- **No Em-Dashes (`—`)**: Replace em-dashes with regular spaced hyphens (` - `), colons, or parentheses.
- **Regional Language Integrity**: Enforce consistent UK British English spelling across UK sites (`discreet`, `practise`/`practice`, `favour`, `judgement` / UK legal conventions).
- **>= 40% Value Delta on Regional Pages**: Every town/county page must include genuine local administrative entities (verified active HMCTS designated court, closed court rerouting notes, real local transport/postcode context, localized FAQs) and rotate structural block layouts deterministically (`slug` hash modulo wireframes).

---

## 4. Pillar III: Schema.org Ontology & Google Rich Results Hygiene

Broken JSON-LD actively suppresses Rich Results eligibility and triggers crawl/structured-data warnings across every URL in Ahrefs.

### 4.1 Strict Schema.org Type/Property Boundaries (Verified Production Rules)
Every emitted `@type` MUST satisfy `schemaorg-current-https.jsonld` property `domainIncludes` inheritance **and** Google Rich Results required-field rules:

1. **`@type: 'Organization'` (Connecting/Introducer Brand)**:
   - **VALID properties**: `name`, `legalName`, `url`, `logo`, `telephone`, `email`, `description`, `contactPoint`, `address`, `areaServed`, `knowsAbout`, `publishingPrinciples`, `sameAs` (brand's own profiles ONLY).
   - **FORBIDDEN on `Organization`**: `priceRange`, `openingHoursSpecification`, and top-level `geo` (these belong to `LocalBusiness` / `Place`, NOT `Organization`).
2. **`@type: 'Place'` / `'PostalAddress'`**:
   - Nest `geo: { '@type': 'GeoCoordinates', latitude, longitude }` **strictly inside** `Place` nodes (never directly on `Organization`).
   - Zero fabricated street addresses (`"Consultation Chambers, High Street"`). Use accurate service delivery disclosures when there is no permanent walk-in office.
3. **`@type: 'Service'` vs `@type: 'LegalService'`**:
   - Introducer platforms that do not practise law MUST NEVER emit `'LegalService'`. Emit `'@type': 'Service'` with `provider: { '@type': 'Organization', ... }` (and omit `priceRange` from the `Organization` `provider` block!).
4. **Tool / Calculator Pages (`@type: 'Service'` + `FAQPage`)**:
   - Google Rich Results requires **both** `offers` **and** `aggregateRating` or `review` whenever `SoftwareApplication` or `WebApplication` is emitted.
   - If real verified user reviews do not exist, **do NOT** fabricate `aggregateRating` and **do NOT** emit `SoftwareApplication`/`WebApplication` (nor WebApplication-only properties like `browserRequirements` on `SoftwareApplication`). Instead emit clean `@type: 'Service'` (`serviceType`, free `Offer`, `provider: Organization`) alongside `@type: 'FAQPage'`.
5. **Articles (`@type: 'Article'`) & Breadcrumbs (`@type: 'BreadcrumbList'`)**:
   - Every editorial guide must include complete `headline`, `datePublished`, `dateModified`, `author` (`Organization` or verified named author), `publisher`, `image` (`ImageObject`), and `mainEntityOfPage`.

---

## 5. Pillar IV: Technical SEO & Ahrefs 100/100 Specification

| Metric / Check | Enforced Standard | Failure Impact |
|---|---|---|
| `<title>` length | **45 - 60 characters** | `< 45` triggers short/suboptimal title warnings; `> 60` truncates & triggers Ahrefs warning |
| `<meta name="description">` | **120 - 155 characters** | `< 120` misses SERP real estate; `> 155` truncates |
| `<h1>` & Headings | Strictly **1 `<h1>`** per page; sequential `h1 -> h2 -> h3` | Hierarchy defects hurt semantic chunking |
| Trailing Slashes | Enforce trailing `/` on all routes matching `next.config` (`trailingSlash: true`) | Missing `/` causes internal 301 redirect hops on static Apache/Nginx |
| Internal Inlinks | Minimum **>= 2 dofollow internal inlinks** per indexable URL | Flags "Page has only 1 inlink" or Orphan warnings |
| OpenGraph & Twitter | `og:title`, `og:description`, `og:url`, `og:image`, `og:type` + Twitter card tags on 100% of pages | Incomplete social & AI preview metadata |
| Error Handling (`/404`) | Custom `404.html` returns HTTP `404` with `<meta name="robots" content="noindex, nofollow">` | Prevents soft-404 indexing |
| Core Web Vitals | Single hero image `priority={true}`; zero horizontal scroll (`320px-1920px`); compiled CSS `>= 40 KB` | Prevents LCP regression, CLS > 0, and Tailwind purge wipeouts |

---

## 6. Automated Zero-Regression QA & Verification Workflow

Never inspect only one surface after changing shared templates (`schema.ts`, `llms-txt.ts`, layout shells). Any shared edit impacts every downstream page type and staged release. Execute all 4 gates cleanly before calling any change complete:

1. **Local Static Build & CSS Verification**:
   - Build target workspace explicitly (`pnpm -C Sites/.../<site> build`) to verify zero TypeScript, lint, or static export failures and verify `out/_next/static/css/*.css >= 40 KB`.
2. **10-Gate Technical SEO Audit**:
   - Run `python3 handoff/scripts/gatekeeper.py --dir <out_dir>` -> require **Exit Code 0 (PASS)**.
3. **Full Schema.org Ontology + Rich Results Audit**:
   - Validate every generated `.html` file against the official `schemaorg-current-https.jsonld` ontology **and** Google Rich Results rules -> require **0 errors** across every JSON-LD block.
4. **Live Production Post-Deploy Crawl & IndexNow Sync**:
   - After explicit human deployment approval (`Rule #0`), crawl **100% of live `sitemap.xml` URLs** (`HTTP 200`), verify `/robots.txt`, `/llms.txt` (UTF-8 / zero non-ASCII corruption / live reachable links), `/404` status + `noindex`, re-run ontology validation on live HTML across every route template (`/`, `/about/`, `/blog/`, `/services/*`, `/locations/...`, `/tools/*`, `/answers/*`), and execute `node scripts/submit-indexnow.js --phase <N>` (`HTTP 200`).

---

## 7. Real-World Regression Post-Mortems (Never Repeat These)

| Incident | Root Cause | Permanent Fix Recorded Here |
|---|---|---|
| **Schema.org Errors Across All Pages** | Changing `['LegalService', 'Organization']` to `'Organization'` left `priceRange`, `openingHoursSpecification`, and top-level `geo` attached to `Organization` | Always re-validate every rendered JSON-LD `@type` against official Schema.org property domains whenever changing `@type` |
| **Google Rich Results Error on Tools** | Removing fabricated `aggregateRating` from `SoftwareApplication` left `SoftwareApplication` without `aggregateRating` or `review` | Emit `@type: 'Service'` + `@type: 'FAQPage'` when verified ratings do not exist |
| **County URL 403 Forbidden in `/llms.txt`** | `/llms.txt` linked to `/locations/{county}/` before `locations/[county]/page.tsx` existed, causing Apache directory listing `403` | Only link routes in `/llms.txt` or `sitemap.xml` that build concrete `index.html` static targets |
| **IndexNow Notice Not Cleared** | `scripts/submit-indexnow.js` pointed to outdated directory paths instead of the active staged `out/sitemap.xml` | Parameterize `--phase` in `submit-indexnow.js` and run after every live upload |
| **Blog Index High AI Flag** | Repeated template phrases (`Key Dilemma Addressed`, `Access ... Practice Guide`) pushed templated n-gram density above Ahrefs thresholds | Keep index card copy crisp, varied, and human-edited |
