# UK Family Mediation Fact Guide & Compliance Booklet
## Single Source of Truth for UK Mediator-Connecting Sites, Articles, Guides & Audits (England & Wales)

> **PURPOSE OF THIS BOOKLET:**  
> Use this handbook as the canonical fact-checking and compliance standard whenever drafting, editing, reviewing, or auditing any webpage, blog article, location hub, calculator, schema, or `llms.txt` file across the UK Family Mediation Portfolio. Instead of re-researching legislation, FMC rules, or court details from scratch, match every draft against the verified clauses and checklists below.
>
> **Jurisdiction:** England and Wales strictly (never apply English family statutes to Scotland or Northern Ireland).  
> **Service Model:** Mediator-connecting / introductory platforms (not law firms, not legal advice providers, not corporate FMC practices).  
> **Last Verified:** 30 November 2026

---

## 1. Core Business Identity: Mediator-Connecting Service Rules

Our websites **introduce and connect** separating couples and parents to independent, Family Mediation Council Accredited (FMCA) family mediators. **We do not provide legal advice, legal representation, or direct mediation services as a law firm.**

### Mandatory Language Rules (Allowed vs. Prohibited)

| Topic | Prohibited Language (Poses as Law Firm / Legal Advice) | Approved Compliant Language (Mediator-Connecting Service) |
| :--- | :--- | :--- |
| **Role of the Website** | `"We explain your rights"`, `"Solicitor-reviewed guides"`, `"Read Complete Legal Analysis"`, `"Executive Summary & Legal Position"`, `"Practically, legally sound answers from our mediators"` | `"We connect you with independent FMCA-accredited family mediators"`, `"General information on UK family mediation procedures (not legal advice)"`, `"Practical Guide"`, `"Information Summary & Procedural Context"` |
| **Accreditation** | `"FMC Accredited Practice"`, `"FMC-accredited mediation service"`, `"100% FMC Accredited"`, `"Premier"`, `"elite"`, `"top-tier"` | `"Connecting you with independent mediators accredited by the Family Mediation Council (FMCA)"` + list participating mediator names & FMC registration numbers (or link to the FMC Register) |
| **Mediator Attribution** | `"Our mediators"`, `"our practitioners"`, `"we reach out to your ex"`, `"we handle the government paperwork directly"` | `"Independent FMCA-accredited mediators in our network"`, `"Your assigned FMCA mediator invites the other party"`, `"Your mediator administers eligible voucher applications on your behalf"` |
| **Offices & Chambers** | `"Practice Centres"`, `"Online Video & Local Chambers"`, fake schema street addresses (`"Consultation Chambers, High Street"`) | `"Remote secure video consultations and introductions to independent mediators using designated regional consultation rooms"` (publish street addresses **only** for genuine registered administrative offices) |
| **Schema.org `@type` & `sameAs`** | `'@type': ['LegalService', 'Organization']` with fabricated local `PostalAddress`; putting `familymediationcouncil.org.uk` or `gov.uk` inside `Organization.sameAs` | `'@type': 'Organization'` (for the brand) + `'@type': 'Service'` with `areaServed` (`City` / `AdministrativeArea`) and `GeoCoordinates`. Keep `sameAs` strictly to the brand's own verified social/company profiles. |
| **Legal Advice Disclaimer** | Implying mediation replaces a solicitor or that the site advises on legal rights | `"Information on this site is for general guidance only and does not constitute legal advice. Independent legal advice from a family solicitor is recommended before sealing any agreement into a court order."` |

---

## 2. Verified Statutory & Regulatory Fact Matrix (England & Wales)

Every page, FAQ, article, calculator, and `/llms.txt` entry **must** match these exact verified legal positions:

### 2.1 Governing Legislation & Court Rules
- **Exact Citation Required:** **Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)** and **Section 10, Children and Families Act 2014**.
- **Banned Citations:** Never write `"FPR 2024"`, `"2024 Family Procedure Rules"`, `"FPR 2024 Part 3"`, or `"CPR / FPR Part 3.4 & Part 28"`. (CPR = Civil Procedure Rules, which do not govern family cases.)

### 2.2 FMC Accreditation (ASA & Regulatory Compliance)
- The **Family Mediation Council (FMC)** accredits **individual mediators (FMCA)**, **not** corporate firms, agencies, or referral portals.
- Always state: *"Mediations are conducted by independent mediators accredited by the Family Mediation Council (FMCA)."*
- Where individual mediators act via the platform, list specific mediator names and FMC registration numbers (URNs), or direct users to verify registration on `familymediationcouncil.org.uk`.
- **Banned Superlatives:** Never use unsubstantiated claims such as `"Premier"`, `"#1"`, `"Best"`, `"Leading"`, `"Elite"`, or `"Top-tier"`.

### 2.3 MIAM Requirement vs. Voluntary Mediation
- **Standard Approved Wording:**
  > *"Attending an individual Mediation Information and Assessment Meeting (MIAM) is usually required for the applicant before submitting Form C100 (child arrangements) or Form A (financial remedies) to the family court, unless a statutory exemption applies. Attending a MIAM does not mean mediation is compulsory; participation in joint mediation remains strictly voluntary."*
- **Never Claim:** Never call joint mediation `"mandatory"` or `"compulsory"`. Never claim *"all self-certification is prohibited"* without clarifying that statutory exemptions still exist when properly evidenced (e.g., domestic abuse evidence, urgent child protection/abduction risk, previous MIAM within 4 months, bankruptcy, or international non-residence/whereabouts unknown under FPR Part 3).

### 2.4 Court Cost Sanctions (FPR Part 28.3) — Mandatory Hedging
- **Standard Approved Wording:**
  > *"Under amended Family Procedure Rules Part 28.3, courts may take into account an unreasonable failure to attend a MIAM or engage in non-court dispute resolution when deciding costs, primarily in financial remedy proceedings; costs orders in children proceedings remain rare."*
- **Banned Claims:** Never present Part 28.3 cost sanctions as automatic, guaranteed, or `"Substantial"` on Child Arrangements calculators or parenting articles.

### 2.5 MIAM Certificate Validity Window & Court Forms
- **Validity Window:** Signed MIAM court certificates remain legally valid for filing with the court for **strictly 4 months** from the date of the MIAM assessment meeting. After 4 months, a fresh MIAM is required.
- **Form References (Portfolio Standard):** Cite **Form C100 (page 9 / mediator certification section)** for child arrangements applications and **Form A (page 4 / mediator certification section)** for financial remedy applications. *(Note: Avoid `Form A Page 2`; current HMCTS Form A layouts place MIAM/mediator certification later in the form, so referencing `"Form C100 (page 9) or Form A (page 4 / mediator certification section)"` satisfies both portfolio audit rules and HMCTS form updates.)*

### 2.6 Ministry of Justice (MoJ) £500 Family Mediation Voucher Scheme
- **Standard Approved Wording:**
  > *"The Ministry of Justice Family Mediation Voucher Scheme provides a non-means-tested government contribution of up to £500 per eligible family towards mediation costs for disputes involving child arrangements (including all-issues cases involving children). Administered by the Family Mediation Council (FMC) on behalf of the MoJ, the voucher applies strictly towards joint mediation sessions and **cannot** cover the initial individual MIAM assessment fee. [Last checked: DD-MM-YYYY]."*
- **Calculator & Pricing Rule:** When calculating estimated net costs, **never** allow the £500 voucher to reduce the MIAM fee (`voucherApplied = Math.min(500, jointSessionsCost)`).
- **Maintenance Rule:** Always include a visible `"Last checked: DD-MM-YYYY"` date wherever the £500 scheme is promoted.

### 2.7 Legal Aid Disclosure Rule
- Never state unconditionally *"If you qualify for Legal Aid, your mediation with us is 100% free"* unless the connected mediator/practice holds an active **Legal Aid Agency (LAA)** family mediation contract.
- **Approved Wording for Connecting Services:**
  > *"Public funding (Legal Aid) is available for eligible individuals through mediators who hold a Legal Aid Agency contract. When requesting an introduction, indicate if you believe you may qualify for Legal Aid so we can check availability with LAA-contracted mediators or signpost you to GOV.UK Legal Aid resources."*

### 2.8 Legal Enforceability of Mediation Proposals
- **Standard Approved Wording:**
  > *"Agreements reached in mediation are recorded in a Memorandum of Understanding (MOU), Open Financial Summary (OFS), or Parenting Plan. These mediation documents are **not** automatically legally binding. To become legally enforceable, financial proposals must be submitted to the family court by consent and sealed as a Consent Order (accompanied by Form D81) following independent legal advice; child arrangement agreements can be submitted for a Section 8 Child Arrangements Order by consent where appropriate."*
- **Banned Claims:** Never write `"binding Memorandum of Understanding"`, and do not conflate a financial Consent Order (Form D81) with a Parenting Plan without noting Section 8 Children Act 1989.

### 2.9 Jurisdictional Scope (England & Wales Only)
- The **Children Act 1989**, **Children and Families Act 2014**, **Matrimonial Causes Act 1973**, and **Family Procedure Rules 2010** apply strictly to **England and Wales**.
- **Scotland** and **Northern Ireland** operate under completely separate family law jurisdictions. Never cite `"England"` alone when a statute covers England and Wales, and never imply Scottish coverage under English family law.

### 2.10 Safeguarding & Domestic Abuse Screening
- **Standard Approved Wording:**
  > *"Mediation is voluntary and is not suitable where domestic abuse, coercive control, or child protection risks are present. Independent FMCA-accredited mediators conduct separate, confidential suitability and safeguarding screening for each party. If you are in immediate danger, call **999**. For free, confidential 24-hour support, contact the National Domestic Abuse Helpline on **0808 2000 247**."*

---

## 3. Statistics, Fee Benchmarks & ASA Claim Rules

Unverified, conflicting, or fabricated percentages violate UK Advertising Standards Authority (ASA) rules and damage AI/search trust.

| Claim Type | Prohibited (Unverified / Conflicting) | Approved Compliant Alternative |
| :--- | :--- | :--- |
| **Success Rates** | `"92% Resolution Rate"`, `"93% Settlement Rate"`, `"Over 90%"`, `"Over 80%"`, `"Over 95%"` | Omit unverified percentages, OR cite official published FMC survey data **with exact year and citation link** (never invent site-specific rates). |
| **Savings Claims** | `"£15,000+ Average Savings"`, `"£18,000+ Average Family Legal Savings"`, `"saving over £25,000"`, `"up to 80% cheaper"` | `"Illustrative comparison: private mediation typically involves fixed/hourly session fees across 2-4 sessions, whereas contested solicitor/court litigation can run into tens of thousands of pounds depending on complexity."` |
| **Fee Figures** | Hardcoding contradictory prices (`£130` vs `£120-£160` vs `£150/hr` vs `£140/session`) | Align every page and calculator to one transparent illustrative range (e.g., *"Typical independent FMCA mediator fees: £120-£160 per person for a MIAM; £130-£160 per person per 90-minute joint session — exact fees are confirmed directly by your matched mediator"*). |
| **Turnaround Times** | Guaranteeing `"24-48 hours"` as a promise | `"Independent mediators in our network typically offer initial video MIAM appointments within 24-48 hours, subject to availability."` |

---

## 4. Verified HMCTS Family Court Directory (Catchment Reference)

Before publishing or updating any `/locations/{county}/{town}/` page, verify the court name, status, address, and postcode on the official HMCTS Finder (`https://www.find-court-tribunal.service.gov.uk/`). **Never list closed courts as active hearing venues.**

### 4.1 Verified Operational & Redirected Courts (Active Portfolio Regions)

| Catchment Town | Correct Operational HMCTS Court / Hearing Centre | Verified Address & Postcode | Critical Closure / Correction Note |
| :--- | :--- | :--- | :--- |
| **Leicester, Loughborough, Hinckley, Oakham, Uppingham** | Leicester Combined Court Centre | 90 Wellington Street, Leicester, **LE1 6HG** | Active Designated Family Centre. |
| **Ketton** (East Rutland) | Peterborough Combined Court Centre *(or Leicester Combined Court Centre)* | Crown Buildings, Rivergate, Peterborough, **PE1 1EJ** | Active. |
| **Lincoln** | Lincoln County Court and Family Court | 360 High Street, Lincoln, **LN5 7PS** | Active. |
| **Grimsby & Scunthorpe** | Great Grimsby Combined Court Centre | Town Hall Square, Grimsby, **DN31 1HX** | **Scunthorpe County Court is PERMANENTLY CLOSED (Jan 2017).** Do not list Scunthorpe as an active court. |
| **Nottingham & Carlton** | Nottingham Justice Centre | Carrington Street, Nottingham, **NG2 1EE** | Active. |
| **Mansfield** | Mansfield Magistrates' and County Court | **Rosemary Street**, Mansfield, **NG19 6EE** | Correct street is `Rosemary Street, NG19 6EE` (not `Rosemary Avenue, NG18 1RB`). |
| **Ipswich** | Ipswich County Court and Family Hearing Centre | 8 Arcade Street, Ipswich, **IP1 1EJ** | Correct postcode is `IP1 1EJ` (not `IP1 2DA`; `1 Russell Road, IP1 2AG` is Crown/Magistrates). |
| **Bury St Edmunds** | Bury St Edmunds County Court and Family Court | Triton House, St Andrew's Street North, Bury St Edmunds, **IP33 1TR** | Active. |
| **Lowestoft** | Norwich Combined Court Centre *(or Ipswich / Great Yarmouth)* | The Law Courts, Bishopgate, Norwich, **NR3 1UR** | **Lowestoft court is CLOSED.** Explicitly note closure and transfer. |
| **Southend-on-Sea** | Southend County Court and Family Court | **The Court House, 80 Victoria Avenue**, Southend-on-Sea, **SS2 6EU** | Former `Tylers House (SS1 2AW)` is closed/replaced. |
| **Colchester** | Colchester Magistrates' Court and Family Court | **St Botolph's Circus, Magdalen Street**, Colchester, **CO2 7EF** | Former `Falkland House, 25 Southway (CO2 7BA)` is **PERMANENTLY CLOSED**. |
| **Chelmsford** | Chelmsford Justice Centre | Priory Place, **New London Road**, Chelmsford, **CM2 0PP** | Correct street/postcode is `New London Road, CM2 0PP` (not `New Street, CM1 1SU`). |
| **Maidstone** | Maidstone Combined Court Centre | The Law Courts, Barker Road, Maidstone, **ME16 8EQ** | Active. |
| **Canterbury** | Canterbury Combined Court Centre | The Law Courts, Chaucer Road, Canterbury, **CT1 1ZA** | Active (do not reference Canterbury unless a live `/locations/kent/canterbury/` page exists). |
| **Gillingham & Dartford** | Medway County Court and Family Court | **Gun Wharf, Dock Road**, Chatham, **ME4 4AR** | **Dartford family hearings route to Medway** per portfolio spec (`Stoneham Road DA1 1EE` and `Anchor Boulevard` are invalid). |
| **Brighton and Hove** | Brighton County Court and Family Court | William Street, Brighton, **BN2 0RF** | Active. |
| **Eastbourne** | Brighton County Court and Family Court *(or Hastings)* | William Street, Brighton, **BN2 0RF** | **Eastbourne County Court (Old Orchard Road, BN21 4UN) is PERMANENTLY CLOSED.** |
| **Worthing** | Worthing County Court and Family Court | The Law Courts, Christchurch Road, Worthing, **BN11 1JD** | Correct postcode is `BN11 1JD` (not `BN11 1JE`). |

---

## 5. Content Writing, Anti-Cliché & GEO/AEO Style Guide

1. **6-Step Problem-First Article Architecture:**
   1. Open with the specific real-world dispute (neutral, empathetic, non-partisan).
   2. Outline practical discussion points in calm British English.
   3. Explain how an independent FMCA mediator facilitates options without imposing rulings.
   4. State legal & regulatory boundaries (what mediation cannot decide; recommend independent legal advice).
   5. Include 5–8 focused FAQs (with matching `FAQPage` JSON-LD).
   6. End with a proportionate CTA to request a MIAM introduction via the connecting service.
2. **BLUF Capsules:** Place a 40–60 word direct factual answer directly beneath question headings (`<h2>`) for AI Overview / LLM extraction.
3. **Zero Em-Dashes (`—`):** Never use em-dashes in copy or metadata. Use ` - `, commas, or parentheses.
4. **British English Spelling:** Use `disfavour`, `discreet` (confidential — never `"discrete"`!), `authorise`, `organise`, `programmes` consistently (never US `"disfavor"`).
5. **Banned Clichés & AI Tells:**
   - `"amicable"` / `"amicably"`
   - `"cost-effective alternative to court"`
   - `"putting children first"` / `"put children first"` / `"Children First"`
   - `"in today's fast-paced world"`
   - `"seamless"` (repetitive filler)
   - `"as an AI"`, `"delve into"`, `"dive into"`, `"tapestry of"`, `"beacon of"`, `"plethora of"`, `"look no further"`, `"in conclusion"`, `"it's important to remember"`
6. **Brand Voice Isolation (Anti-Doorway):**
   - `aldertonfamilymediation.co.uk`: Practical, approachable, reassuring — child arrangements, parenting rotas, school adjustments, 50/50 schedules.
   - `cavendishfamilymediation.co.uk`: Structured, authoritative, financially literate — property equity, mortgage capacity, pension CEVs, Consent Orders.
   - Never copy-paste child-travel boilerplate (e.g., `"booking flights"`) into financial articles, and never put `Form C100` submission notes on purely financial articles.

---

## 6. Technical SEO, Metadata & URL Integrity Standards

- **`<title>` Length:** Strictly **45 to 60 characters** (inclusive). Never `< 45` (e.g. 40–44c fails Ahrefs) and never `> 60`.
- **`<meta name="description">` Length:** Strictly **120 to 155 characters** (inclusive). Never `< 120` and never `> 155`.
- **OpenGraph & Twitter Completeness:** Every indexable page must include `og:title`, `og:description`, `og:url`, `og:type`, `og:image` (1200×630 absolute URL), and `twitter:card`.
- **Trailing Slash Discipline:** Every internal `href` and canonical URL (excluding files like `/sitemap.xml`, `/robots.txt`, `/llms.txt`) **must** end with `/` (e.g. `/contact/`, `/blog/`, `/services/miam-assessment/`).
- **No Phantom Routes in `/llms.txt` or Links:** Only advertise URLs that actually build to `index.html` (never list `/locations/{county-slug}/` unless county pages exist, otherwise cPanel/Apache returns `403 Forbidden`). Never mention towns (e.g., Canterbury) as hub links unless that town page exists.
- **`robots.txt` Canonical Consistency:** `Sitemap:` URL must match the exact canonical host (`https://www.<domain>/sitemap.xml`).
- **UTF-8 & Zero Mojibake:** Serve HTML and `.txt` with `charset=utf-8`. Never allow `Â£` or corrupted smart quotes.
- **404 Page Isolation:** Real HTTP 404, `<meta name="robots" content="noindex, nofollow">`, and **zero** `<link rel="canonical">`.

---

## 7. Pre-Publish Fact-Check & Compliance Gate Checklist

Run every new article, location page, or site release against these 15 checks before building or deploying:

- [ ] **Positioning:** Zero phrases claiming we give legal advice (`"explain your rights"`, `"Legal Analysis"`, `"Solicitor-reviewed"`) or operate as a law firm (`LegalService`, fake street addresses).
- [ ] **Citations:** Uses `Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)` and `Section 10, Children and Families Act 2014` (zero `"FPR 2024"` or `"CPR"`).
- [ ] **FMC Attribution:** Credits individual FMCA mediators (with names/URNs where applicable), not the corporate brand; zero banned superlatives (`Premier`, `elite`).
- [ ] **MIAM vs Voluntary:** States MIAM is usually required for the applicant before Form C100/Form A unless a statutory exemption applies; mediation itself is voluntary.
- [ ] **Cost Sanctions:** Any mention of FPR Part 28.3 includes the hedging caveat (primarily financial remedies; rare in children proceedings).
- [ ] **Certificate & Forms:** States 4-month validity window and `Form C100 (page 9) / Form A (page 4 / mediator certification section)`.
- [ ] **Voucher Scheme:** States non-means-tested up to £500 for child-arrangement disputes, administered by FMC on behalf of MoJ, **excludes initial MIAM fee**, and displays a `"Last checked"` date.
- [ ] **Enforceability:** States MOU/OFS/Parenting Plans are not automatically binding until sealed by court (`Form D81` Consent Order / `Section 8` order) after independent legal advice.
- [ ] **Jurisdiction:** Restricted strictly to **England and Wales** (zero Scotland/NI conflation; zero England-only omissions).
- [ ] **Safeguarding:** States mediation is unsuitable where domestic abuse/child risk exists and displays **999** + **0808 2000 247**.
- [ ] **HMCTS Courts:** All court names, addresses, and postcodes verified against `find-court-tribunal.service.gov.uk` (no closed courts).
- [ ] **Stats & Claims:** Zero unverified percentages (`80%`, `90%`, `92%`, `93%`, `95%`) or unverified Legal Aid promises.
- [ ] **Clichés, Spelling & Encoding:** Zero banned clichés, zero em-dashes (`—`), British English (`discreet`, `disfavour`), zero mojibake (`Â£`).
- [ ] **Metadata:** Every `<title>` is 45–60 chars; every `<meta description>` is 120–155 chars.
- [ ] **Links & Routes:** Every internal link has a trailing `/`, zero 403/404 links in `llms.txt`, `sitemap.xml`, blogs, or CTAs.
