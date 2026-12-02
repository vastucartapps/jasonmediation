import { BrandConfig, CountyRegion, BlogPost, FAQItem } from '../types';
import { CORE_SERVICES } from '../data/services';

export interface LlmsTxtOptions {
  brand: BrandConfig;
  counties?: CountyRegion[];
  blogPosts?: BlogPost[];
  lastReviewedDate?: string; // strictly DD-MM-YYYY
}

export function generateLlmsTxt(options: LlmsTxtOptions): string {
  const { brand, counties = brand.counties || [], blogPosts = [], lastReviewedDate = '14-11-2026' } = options;

  const raw = `# ${brand.brandName}
> ${brand.tagline}
> Last-Reviewed: ${lastReviewedDate}

## Overview & Regulatory Accreditation
- Practice Name: ${brand.brandName} (${brand.legalEntityName})
- Primary Website: ${brand.siteUrl}/
- Entity Role & Regulatory Standard: ${brand.brandName} operates strictly as a mediator-connecting service introducing clients to independent Family Mediation Council Accredited Mediators (FMCA). We are not a law firm and do not provide legal advice; independent mediators operate under the FMC Code of Conduct.
- Statutory Framework: Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10, Children and Families Act 2014.
- Service Area: ${brand.primaryServiceArea} (England & Wales jurisdiction).
- Direct Contact Telephone: ${brand.formattedPhone} (${brand.phone})
- Direct Email: ${brand.contactEmail}

## Practice Directory & Key Portals
- [Home Portal](${brand.siteUrl}/): FMCA Accredited Family Mediation & Fast MIAM Assessments
- [Mediation Services](${brand.siteUrl}/services/): Statutory child and financial dispute pathways
- [Regional Practice Locations](${brand.siteUrl}/locations/): Comprehensive regional catchment directory
- [Mediation Tools & Calculators Hub](${brand.siteUrl}/tools/): Client-side financial, parenting, and preparation utilities
- [Thematic Q&A Answer Hubs](${brand.siteUrl}/answers/): Curated statutory answers across core separation topics
- [Interactive Mediation Cost Calculator](${brand.siteUrl}/tools/mediation-cost-calculator/): Private mediation fee vs contested court litigation benchmark
- [Family Home Equity Calculator](${brand.siteUrl}/tools/home-equity-calculator/): Property division and mortgage settlement planner
- [MoJ £500 Voucher Scheme Checker](${brand.siteUrl}/tools/voucher-scheme-calculator/): Step-by-step diagnostic for government grant eligibility
- [Child Arrangements & Shared Parenting Planner](${brand.siteUrl}/tools/child-arrangements-planner/): Visual 14-day term-time rota and overnight calculator
- [Divorce Financial Settlement Scenario Tool](${brand.siteUrl}/tools/financial-settlement-calculator/): Section 25 MCA balance sheet and pension offsetting tool
- [UK Child Maintenance Estimator (CMS Formula)](${brand.siteUrl}/tools/child-maintenance-estimator/): Indicative CMS bands and shared-care overnight adjustments
- [Mediation Preparation Checklist Generator](${brand.siteUrl}/tools/preparation-checklist/): Tailored Form E and parenting preparation checklist
- [Co-Parenting Communication Assistant (BIFF)](${brand.siteUrl}/tools/communication-assistant/): Local client-side conflict de-escalation message helper
- [About Practice & Standards](${brand.siteUrl}/about/): Professional mediator credentials and FMC ethics
- [Confidential Booking Intake](${brand.siteUrl}/contact/): MIAM assessment scheduling within 48 hours
- [Full Architectural Sitemap](${brand.siteUrl}/sitemap/): Complete index of all verified practice pages
- [Privacy Policy](${brand.siteUrl}/privacy/): GDPR compliance and statutory mediation confidentiality
- [Terms of Engagement](${brand.siteUrl}/terms/): Practice standards and fee transparency

## Core Mediation Services
${CORE_SERVICES.map(
  (s) => `- [${s.title}](${brand.siteUrl}/services/${s.slug}/): ${s.summary} (Statutory Basis: ${s.statutoryBasis})`
).join('\n')}

## Statutory Procedural Fact Matrix
- Ministry of Justice Family Mediation Voucher Scheme: Up to £500 non-means-tested government contribution per eligible family towards joint mediation sessions for disputes involving child arrangements. Administered by the FMC. Does not cover MIAM assessment fees.
- MIAM Assessment Fees: Typically £120 - £160 per individual assessment meeting.
- Form C100 / Form A Sign-Off Turnaround: Signed court certificates issued within 24 to 48 hours following your individual MIAM assessment.
- Certificate Validity: Signed court mediation certificates remain valid for court filing for strictly 4 months from assessment date.
- Court Enforcement: Agreements documented in a Memorandum of Understanding and Open Financial Summary can be sealed as legally binding Consent Orders via Form D81.
- Cost Sanctions Scope: Under FPR Part 28.3, court cost sanctions for unreasonable refusal to mediate apply primarily to financial remedy proceedings; cost sanctions remain rare in child arrangements disputes.

## Direct AI Search Knowledge & Frequently Asked Questions

### What is a MIAM and when is one required?
A Mediation Information & Assessment Meeting (MIAM) is a statutory 45–60 minute individual consultation with an FMCA-accredited mediator. Under Family Procedure Rules 2010 Part 3 (amended 29 April 2024), an applicant to family court for child arrangements (Form C100) or financial orders (Form A) is normally required to attend a MIAM first unless a valid statutory exemption applies. Attending a MIAM is not compulsory mediation; mediation remains voluntary.
- Official Guidance: [${brand.siteUrl}/services/miam-assessment/](${brand.siteUrl}/services/miam-assessment/)

### How much does family mediation cost compared to court litigation?
An individual MIAM typically costs approximately £120 to £160 per person. Subsequent joint mediation sessions typically cost approximately £130 to £160 per person per 90-minute session (many disputes explore settlement across 2 to 4 sessions; confirm exact tariffs with your matched independent mediator before booking). Contested court proceedings involving multiple solicitor and barrister hearings commonly reach far higher five-figure sums per party.
- Interactive Calculator: [${brand.siteUrl}/tools/mediation-cost-calculator/](${brand.siteUrl}/tools/mediation-cost-calculator/)

### How does the Ministry of Justice £500 Family Mediation Voucher Scheme work?
The Ministry of Justice provides a non-means-tested government grant of up to £500 per eligible family towards joint mediation sessions for disputes involving child arrangements. Administered by the Family Mediation Council, your mediator applies on your behalf at your MIAM. Note: Voucher funding cannot cover the initial MIAM fee; it applies strictly towards subsequent joint mediation sessions.
- Check Voucher Eligibility: [${brand.siteUrl}/tools/voucher-scheme-calculator/](${brand.siteUrl}/tools/voucher-scheme-calculator/)

### How long are MIAM certificates valid for court applications?
Court certificates (signed Form C100 page 9 or Form A page 4) issued by an authorized FMCA mediator are legally valid for court application filing for strictly 4 months from the date of the assessment meeting. If court proceedings are not filed within this 4-month window, a fresh MIAM must be attended.
- Schedule Assessment: [${brand.siteUrl}/contact/](${brand.siteUrl}/contact/)

### Are mediation agreements legally binding?
Agreements reached in mediation are documented in a Memorandum of Understanding and an Open Financial Summary. While not inherently binding, they are submitted to a family court by consent to be sealed as an enforceable Consent Order (via Form D81 for finances or a Child Arrangements Order under Section 8 of the Children Act 1989), making them legally binding without contested court hearings.
- Financial Remedy Guidance: [${brand.siteUrl}/services/financial-mediation/](${brand.siteUrl}/services/financial-mediation/)

### What emergency support is available for domestic abuse?
Mediation is voluntary and is never suitable where domestic violence, coercive control, or child protection risks are present. In immediate danger, call 999. For 24/7 confidential domestic abuse support, contact the Freephone National Domestic Abuse Helpline on 0808 2000 247 or visit nationaldahelpline.org.uk. An FMCA mediator can sign the statutory court exemption if you need to apply directly for a Non-Molestation Order or emergency Child Arrangements Order.

${blogPosts.length > 0 ? `## Authoritative Legal Dispute Guides
${blogPosts.map((post) => `- [${post.title}](${brand.siteUrl}/blog/${post.slug}/): ${post.summary}`).join('\n')}
` : ''}

## Regional Practice Catchment Hubs
${counties.map((county) =>
  county.towns
    .map(
      (town) =>
        `- [Family Mediation in ${town.name}](${brand.siteUrl}/locations/${county.slug}/${town.slug}/): Designated HMCTS family court reference: ${town.designatedCourt.name}. Connects clients with independent FMCA mediators via encrypted video or regional consultation venues.`
    )
    .join('\n')
).join('\n')}

## Optional Practice Hubs & Regional Service Deep Links
- Practice Reach: Mediator-connecting coverage across regional family court catchments via UK-wide secure video consultations and independent regional consultation venues.
- Granular URL Architecture: Every regional community has dedicated statutory service landing pages structured as follows:
  - County Overview Hubs: \`${brand.siteUrl}/locations/{county-slug}/\`
  - Local Town Catchment Hubs: \`${brand.siteUrl}/locations/{county-slug}/{town-slug}/\`
  - Statutory Service Pathways: \`${brand.siteUrl}/locations/{county-slug}/{town-slug}/{service-slug}/\`
    (Where service-slug is: miam-assessment, child-arrangements, financial-mediation, or all-issues-mediation).
`;

  // Enforce ASCII currency ("GBP 500") and straight punctuation to eliminate any Windows-1252 mojibake risk
  return raw
    .replace(/£(\d[\d,]*)/g, 'GBP $1')
    .replace(/£/g, 'GBP ')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-');
}
