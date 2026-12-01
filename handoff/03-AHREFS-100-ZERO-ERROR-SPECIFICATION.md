# Ahrefs 100/100 Health Score: Zero-Error Technical SEO Specification

> **GOAL**: Eliminate 100% of errors, warnings, and notices reported by Ahrefs Site Audit, SEMrush, and Screaming Frog. Achieve an undeniable **100/100 Site Health Score** upon first crawl.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. Summary of Inviolable Ahrefs Health Metrics

```mermaid
graph TD
    A["Ahrefs 100/100 Health Score"] --> B["0 Internal 3xx Redirect Hops (Trailing Slash)"]
    A --> C["0 Internal 4xx/5xx Client/Server Errors"]
    A --> D["Metadata Strict Bounds (Title: 45-60 chars, Desc: 120-155 chars)"]
    A --> E["Schema Validation (0 Google Rich Results Errors, Full Organization & Article)"]
    A --> F["OpenGraph Completeness (og:title, og:desc, og:image, og:url)"]
    A --> G["0 Inlink Deficits (>= 2-3 dofollow inlinks per indexable page)"]
    A --> H["Clean 404 Page (Noindex, No Canonical)"]
```

---

## 2. Strict Title & Meta Description Boundaries (Preventing Length Warnings)

Ahrefs strictly measures pixel width and character counts. Deviating from these thresholds triggers warnings:

| Metadata Field | Minimum Length | Maximum Length | Optimal Structure & Rules |
| :--- | :--- | :--- | :--- |
| **`<title>`** | **45 characters** | **60 characters MAX** | `[Primary Service] [Location] \| [Brand Name]`<br/>*Hard Cap: Exactly 60 characters. Anything >=61 characters triggers Ahrefs Warning "Title too long".*<br/>*Example (56 chars): `£500 Voucher Scheme Checker \| Cavendish Family Mediation`* |
| **`<meta name="description">`** | **120 characters** | **155 characters MAX** | Compelling conversion hook with numbers, timeline, and CTA.<br/>*Hard Cap: 155 characters. Anything >=161 characters triggers Ahrefs Warning "Meta description too long".*<br/>*Example (149 chars): `Check eligibility for the £500 Ministry of Justice mediation voucher scheme in England. Fast online assessments by accredited FMCA mediators.`* |

### Defending Metadata in Next.js:
```typescript
export const metadata: Metadata = {
  title: '£500 Voucher Scheme Checker | Alderton Family Mediation', // 55 chars - SAFE
  description:
    'Instant eligibility diagnostic for the £500 family mediation voucher scheme. FMC-accredited online assessments for parents in England.', // 135 chars - SAFE
};
```

---

## 3. Schema.org & Google Rich Results Validation Rules

Ahrefs tests structured data against Google's Rich Results criteria. Improper schema generates:
- `Notice-Structured_data_has_Google_rich_results_validation_error`
- `Notice-indexable-Organization_schema_missing_or_incomplete`
- `Notice-indexable-Article_page_missing_Article_schema`

### Rule A: Tool & Calculator Schema (Avoiding `WebApplication` Rich Results Failure)
Google's Rich Results Test validates software applications strictly for search enhancement cards. Standalone `@type: "WebApplication"` without `aggregateRating` or `review` triggers a validation warning/error:
- **Solution**: Nest the calculator inside the main unified `@graph` array as a `SoftwareApplication` or link it directly as a service feature:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://example.com/tools/voucher-scheme-calculator/#app",
      "name": "£500 Voucher Scheme Checker",
      "url": "https://example.com/tools/voucher-scheme-calculator/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All modern web browsers",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "GBP"
      },
      "provider": {
        "@id": "https://example.com/#organization"
      }
    }
  ]
}
```

### Rule B: Complete Organization Schema
The homepage **MUST** contain a fully populated `Organization` entity. Missing `logo` or `contactPoint` triggers Ahrefs notices:
```json
{
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Brand Name",
  "url": "https://example.com",
  "logo": {
    "@type": "ImageObject",
    "@id": "https://example.com/#logo",
    "url": "https://example.com/images/logo.webp",
    "caption": "Brand Name Crest",
    "width": 512,
    "height": 512
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+44-116-555-0199",
      "contactType": "customer service",
      "areaServed": "GB",
      "availableLanguage": "English"
    }
  ],
  "sameAs": [
    "https://www.familymediationcouncil.org.uk/find-local-mediator/"
  ]
}
```

### Rule C: Mandatory Article Schema on Verification & Guide Pages
Any informational page, technical guide, analytical protocol, or verification overview must include an `Article` or `TechArticle` schema:
```json
{
  "@type": "Article",
  "@id": "https://example.com/verification/#article",
  "headline": "Analytical Verification Standards & Testing Protocols",
  "description": "Comprehensive quality assurance protocols, HPLC purity assays, and mass spectrometry standards.",
  "inLanguage": "en-GB",
  "datePublished": "2026-01-15T08:00:00Z",
  "dateModified": "2026-11-20T10:30:00Z",
  "author": {
    "@id": "https://example.com/#organization"
  },
  "publisher": {
    "@id": "https://example.com/#organization"
  },
  "mainEntityOfPage": "https://example.com/verification/"
}
```

---

## 4. OpenGraph Tags Completeness (Zero Social Card Warnings)

Ahrefs flags any indexable page missing OpenGraph tags as `Warning-Open_Graph_tags_incomplete`. Every page (including `/contact/` and `/about/`) must declare:
- `og:title`
- `og:description`
- `og:url`
- `og:type` (`website` or `article`)
- `og:image` (absolute URL with `width: 1200, height: 630`)
- `twitter:card` (`summary_large_image`)

```typescript
export const metadata: Metadata = {
  title: 'Contact Editorial Desk | Peptides UK',
  description: 'Inquire with our scientific editorial board regarding chemical monographs and analytical protocols.',
  openGraph: {
    title: 'Contact Editorial Desk | Peptides UK',
    description: 'Inquire with our scientific editorial board regarding chemical monographs and analytical protocols.',
    url: 'https://peptides-uk.org/contact/',
    type: 'website',
    images: [{
      url: 'https://peptides-uk.org/images/hero.webp',
      width: 1200,
      height: 630,
      alt: 'Peptides UK Scientific Desk',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Editorial Desk | Peptides UK',
    description: 'Inquire with our scientific editorial board regarding chemical monographs.',
    images: ['https://peptides-uk.org/images/hero.webp'],
  },
};
```

---

## 5. Inbound Internal Link Hierarchy (Minimum 2–3 Dofollow Inlinks)

Ahrefs penalizes pages that have only 1 incoming dofollow internal link (`Notice-indexable-Page_has_only_one_dofollow_incoming_internal_link`).
- **Never allow utility pages like `/contact/`, `/sitemap/`, or `/verification/` to have only 1 inbound link.**
- **The Spiderweb Standard**:
  1. Main Navigation Header (Dofollow)
  2. Footer Navigation Links (Dofollow)
  3. Visual HTML Sitemap (`/sitemap/`) (Dofollow)
  4. Contextual in-body links from relevant articles or callout boxes.

---

## 6. Eliminating 3xx Redirect Hops & 4xx/5xx Errors

1. **Trailing Slash Discipline**:
   - Every internal link in `<Link href="...">` or `<a href="...">` **MUST** include a trailing slash (`/services/`, `/contact/`).
   - `trailingSlash: true` must remain enabled in `next.config.ts`.
2. **Preventing 5xx Server Errors**:
   - Follow `02-CORE-WEB-VITALS-AND-PERFORMANCE.md` for static asset immutable headers and keep-alive settings to prevent Cloudflare 520 and 525 origin drops during heavy crawls.
3. **Automated Verification**:
   - Run before every build presentation:
     ```bash
     python3 handoff/scripts/crawl-verifier.py --dir out
     ```

---

## 7. The 404 Page Strict Isolation Rule

If a 404 page is misconfigured, Google Search Console and Ahrefs will report thousands of **"Soft-404"** errors.

### Mandatory 404 Configuration (`out/404.html`):
1. **HTTP Status Code**: Must return real HTTP `404 Not Found`.
2. **Robots Meta Tag**: Must contain `<meta name="robots" content="noindex, nofollow">`.
3. **Distinct Title**: Must be `<title>404 - Page Not Found | [Brand Name]</title>`.
4. **NO Canonical Tag**: A 404 page **MUST NEVER** have a `<link rel="canonical">` tag pointing to itself or to the homepage.
