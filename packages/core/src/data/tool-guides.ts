import { ToolGuideContent } from '../components/tools/ToolGuideSection';

export const TOOL_GUIDES: Record<string, ToolGuideContent> = {
  'mediation-cost-calculator': {
    slug: 'mediation-cost-calculator',
    shortTitle: 'Mediation vs Court Cost Calculator',
    guideHeading: 'Understanding Family Mediation Fees vs Contested Court Litigation Costs',
    guideParagraphs: [
      'When parents or divorcing spouses face a separation dispute in England and Wales, financial uncertainty often prevents early resolution. Private family mediation conducted by an independent Family Mediation Council Accredited (FMCA) mediator operates on transparent per-person fees, typically £120 to £160 for an individual Mediation Information and Assessment Meeting (MIAM) and £130 to £160 per person for subsequent 90-minute joint or shuttle sessions. Most families resolve child arrangements or financial proposals across 2 to 4 joint sessions over 4 to 8 weeks.',
      'By contrast, contested court litigation through family solicitors and barristers frequently escalates rapidly once Form C100 (child arrangements) or Form A (financial remedy) is issued. Court backlogs across regional HMCTS family centres regularly extend final hearings beyond 12 to 18 months, while open-ended hourly legal billing routinely leaves each spouse facing £12,000 to £35,000+ in combined legal representation costs.',
      'Our cost calculator also models the non-means-tested £500 Ministry of Justice Family Mediation Voucher Scheme. Crucially, under official FMC administration rules, the £500 voucher contribution can strictly subsidise joint mediation sessions in cases involving child arrangements (or All-Issues matters covering both children and finances). It never reduces or replaces the initial individual MIAM fee, and purely financial cases without children do not qualify for the £500 grant.',
      'Under Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10 of the Children and Families Act 2014, judges expect applicants to attend a MIAM before filing court proceedings unless a verified statutory exemption applies. Under amended FPR Part 28.3, courts may take into account an unreasonable failure to attend a MIAM or mediate when deciding costs, primarily in financial remedy proceedings; costs orders in children proceedings remain rare.',
    ],
    keyTakeaways: [
      'MoJ £500 vouchers apply strictly toward joint sessions for child-related disputes, never initial MIAM fees.',
      'Mediations conducted by independent FMCA mediators keep both spouses in control of legal spending.',
      'Shuttle mediation (separate virtual or physical rooms) incurs zero surcharge at standard session tariffs.',
      'Written proposals (MOU/OFS) require independent legal advice and court approval (Form D81) to become binding.',
    ],
    scenariosHeading: 'Three Worked Family Mediation Cost Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Parenting Rota (1 Joint Session)',
        situation: 'Separated parents agreeing term-time alternate weekends and summer holiday dates.',
        inputsUsed: '2 MIAMs (£260 total) + 1 Joint Session (£280) with £500 MoJ Voucher',
        illustrativeOutcome: '£280 joint fee covered in full by voucher; couple pays £260 total MIAMs (vs £12,000+ court estimate).',
      },
      {
        title: 'Scenario 2: All-Issues Separation (3 Sessions)',
        situation: 'Divorcing couple resolving school schedules, house equity, and pensions together.',
        inputsUsed: '2 MIAMs (£260) + 3 Joint Sessions (£840) minus £500 MoJ Voucher',
        illustrativeOutcome: 'Net combined couple spend of £600 total (£300 per spouse) over 6 weeks.',
      },
      {
        title: 'Scenario 3: Purely Financial Remedy (3 Sessions)',
        situation: 'Married couple with grown children dividing property equity and final salary pensions.',
        inputsUsed: '2 MIAMs (£260) + 3 Joint Sessions (£840), no MoJ child voucher applied',
        illustrativeOutcome: 'Net combined spend of £1,100 total (vs £18,000 to £35,000 contested Form A litigation).',
      },
    ],
    sources: [
      { label: 'GOV.UK Mediation Voucher Guidance', url: 'https://www.gov.uk/guidance/family-mediation-voucher-scheme' },
      { label: 'Family Mediation Council Standards', url: 'https://www.familymediationcouncil.org.uk/' },
      { label: 'Family Procedure Rules Part 3', url: 'https://www.justice.gov.uk/courts/procedure-rules/family/parts/part_03' },
    ],
    faqs: [
      {
        question: 'Can the £500 MoJ voucher pay for my initial MIAM appointment?',
        answer: 'No. Under Ministry of Justice and Family Mediation Council guidelines, the £500 voucher applies strictly to joint mediation sessions after both parties have completed their initial MIAMs.',
      },
      {
        question: 'Why does the calculator separate child and financial adverse costs?',
        answer: 'Under amended FPR Part 28.3, courts may take into account an unreasonable failure to attend a MIAM or mediate when deciding costs, primarily in financial remedy proceedings; costs orders in children proceedings remain rare.',
      },
      {
        question: 'Are mediation fees charged per person or per couple?',
        answer: 'Most independent FMCA mediators charge per person for individual MIAMs (£120-£160) and joint sessions (£130-£160), though couples can agree to split fees unequally or have one partner fund initial sessions.',
      },
      {
        question: 'Does the fee include drafting a legally binding Consent Order?',
        answer: 'Mediation fees cover the mediator preparing your Memorandum of Understanding and Open Financial Summary. A family solicitor converts those summaries into a Consent Order (with Form D81) alongside independent legal advice.',
      },
      {
        question: 'What if Legal Aid applies to my circumstances?',
        answer: 'If one party qualifies for Legal Aid through an LAA-contracted mediator, their MIAM, joint mediation sessions, and their former partner’s MIAM and first session may be publicly funded.',
      },
    ],
    relatedTools: [
      { slug: 'voucher-scheme-calculator', label: '£500 Voucher Scheme Checker', summary: 'Verify in 60 seconds if your child dispute qualifies for the MoJ grant.' },
      { slug: 'home-equity-calculator', label: 'Family Home Equity Calculator', summary: 'Calculate net divisible property equity after mortgage and selling costs.' },
      { slug: 'financial-settlement-calculator', label: 'Financial Settlement Scenario Tool', summary: 'Model overall asset, debt, and pension divisions under Section 25 MCA.' },
    ],
  },
  'home-equity-calculator': {
    slug: 'home-equity-calculator',
    shortTitle: 'Family Home Equity Calculator',
    guideHeading: 'Calculating True Divisible Equity Before Financial Mediation',
    guideParagraphs: [
      'For most separating couples in England and Wales, the matrimonial home represents the largest capital asset on the Form E disclosure schedule. Disagreements often start when one spouse divides the headline Rightmove or Zoopla estimate by two without accounting for the outstanding mortgage redemption balance, early repayment charges (ERCs), secured home-equity loans, estate agency commissions plus 20% VAT, and residential conveyancing disbursements.',
      'This calculator establishes realistic net divisible equity by deducting your mortgage redemption figure, secured charges, and estimated selling costs from an agreed market appraisal average. When both spouses begin mediation using net rather than gross figures, buyout feasibility and onward rehousing deposits become immediately clearer.',
      'Under Section 25 of the Matrimonial Causes Act 1973, housing equity is rarely evaluated in a mathematical vacuum. While 50/50 equality is the starting benchmark for marital acquest, the first statutory priority is meeting the housing needs of any dependent children under 18. Depending on mortgage borrowing capacities, couples frequently explore three options in mediation: a sole buyout using new mortgage borrowing, an immediate market sale, or a deferred sale (Mesher arrangement) triggered when the youngest child turns 18 or completes secondary education.',
      'Remember that no calculator can dictate a binding property transfer. Any equity division agreed with an independent FMCA-accredited mediator is recorded in a Memorandum of Understanding and Open Financial Summary, then submitted by consent to court via Form D81 following independent legal advice.',
    ],
    keyTakeaways: [
      'Always request a written Mortgage Redemption Statement showing early repayment penalties.',
      'Include 1.0% to 1.5% estate agency fees plus 20% VAT and ~£1,500 conveyancing when valuing sale proceeds.',
      'Where one spouse buys out the other on transfer of equity, estate agent commission is usually omitted.',
      'Children’s housing security under Section 25 MCA 1973 overrides strict 50/50 percentages if needs require.',
    ],
    scenariosHeading: 'Three Worked Property Equity Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Joint Market Sale (50/50)',
        situation: 'Divorcing couple with grown children selling a £360,000 semi-detached home.',
        inputsUsed: '£360k value - £140k mortgage - £5,184 agent+VAT - £1,500 legal = £213,316 net',
        illustrativeOutcome: 'Each spouse receives £106,658 net proceeds toward independent deposits.',
      },
      {
        title: 'Scenario 2: Primary Carer Needs Split (65/35)',
        situation: 'One parent housing two primary school children with lower borrowing capacity.',
        inputsUsed: '£400k value - £200k mortgage = £200k gross equity; 65/35 needs adjustment',
        illustrativeOutcome: 'Primary carer receives £130,000 share to bridge mortgage gap for a local 3-bed home.',
      },
      {
        title: 'Scenario 3: Buyout Transfer of Equity',
        situation: 'Spouse A keeps the £300,000 property and assumes the £160,000 mortgage solo.',
        inputsUsed: '£300k value - £160k mortgage = £140k net equity (no estate agent fee)',
        illustrativeOutcome: 'Spouse A remortgages for £230,000 (£160k existing + £70k lump sum to Spouse B).',
      },
    ],
    sources: [
      { label: 'Matrimonial Causes Act 1973 s.25', url: 'https://www.legislation.gov.uk/ukpga/1973/18/section/25' },
      { label: 'GOV.UK Money & Property on Divorce', url: 'https://www.gov.uk/money-property-when-relationship-ends' },
      { label: 'Family Mediation Council', url: 'https://www.familymediationcouncil.org.uk/' },
    ],
    faqs: [
      {
        question: 'Should we deduct estate agent fees if one partner is buying the other out?',
        answer: 'No. When one spouse retains the home via a transfer of equity, there is no open-market estate agent sale, though modest conveyancing/legal re-mortgage costs may be factored in.',
      },
      {
        question: 'What if we disagree about how much the family home is worth?',
        answer: 'Independent FMCA mediators typically suggest obtaining three local estate agent market appraisals and taking the mid-point, or commissioning a single joint RICS Red Book valuation if significant disagreement remains.',
      },
      {
        question: 'Can one spouse simply take over the existing joint mortgage?',
        answer: 'Only with the mortgage lender’s written consent following an affordability stress test. If the lender declines to release the outgoing spouse, a deferred sale (Mesher order) or market sale may be discussed.',
      },
      {
        question: 'How are gifted deposits from parents treated in property equity splits?',
        answer: 'Gifts mixed into the family home are generally treated as matrimonial property where needed for housing, unless clearly protected as a formal repayable loan or Deed of Trust and surplus capital exists.',
      },
      {
        question: 'Does moving out of the house forfeit my share of the equity?',
        answer: 'No. Moving out to reduce conflict does not surrender your legal or beneficial ownership rights, although ongoing mortgage payments and occupation rent arguments can be addressed in financial mediation.',
      },
    ],
    relatedTools: [
      { slug: 'financial-settlement-calculator', label: 'Financial Settlement Scenario Tool', summary: 'Combine home equity with pensions, savings, and debts in one balance sheet.' },
      { slug: 'mediation-cost-calculator', label: 'Mediation vs Court Cost Calculator', summary: 'Compare mediation cost vs contested Form A property litigation.' },
      { slug: 'preparation-checklist', label: 'Mediation Preparation Checklist', summary: 'Generate the exact mortgage and property valuation paperwork list.' },
    ],
  },
  'voucher-scheme-calculator': {
    slug: 'voucher-scheme-calculator',
    shortTitle: '£500 Family Mediation Voucher Checker',
    guideHeading: 'Eligibility Criteria for the Ministry of Justice £500 Mediation Voucher Scheme',
    guideParagraphs: [
      'The Ministry of Justice Family Mediation Voucher Scheme provides a non-means-tested government contribution of up to £500 per eligible family toward the cost of family mediation in England and Wales. Administered nationally by the Family Mediation Council (FMC), the scheme was introduced to help separating parents resolve disputes outside overloaded family courts without facing upfront financial barriers.',
      'Unlike Legal Aid, the £500 voucher requires zero means testing, payslip audits, or bank statement checks. High earners and lower-income households qualify equally, provided the core statutory criteria are satisfied. Most importantly, the dispute must involve arrangements for a child (or children) under 18, or cover All-Issues mediation addressing both child arrangements and divorce finances together.',
      'A frequent misconception is that the £500 voucher covers the initial individual MIAM consultation. Under FMC rules, the voucher only funds joint mediation sessions after both parents have attended their separate MIAMs and agreed to mediate. Your assigned FMCA-accredited mediator submits the voucher claim directly to the FMC once joint mediation commences, and the £500 credit is deducted directly from your joint session fees.',
      'Each family is permitted one £500 voucher claim across the lifetime of the dispute. If mediation does not proceed after the individual MIAMs, or if the dispute solely concerns financial assets with no minor children involved, standard private fees (or Legal Aid if eligible) apply instead.',
    ],
    keyTakeaways: [
      'Completely non-means-tested: household income or savings do not disqualify you.',
      'Must involve a child-related dispute (Child Arrangements or All-Issues Mediation).',
      'Applies strictly to subsequent joint sessions, never the initial MIAM assessment fee.',
      'Administered solely by participating FMCA-accredited mediators registered with the FMC.',
    ],
    scenariosHeading: 'Three Worked £500 MoJ Voucher Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Unmarried Parents Agreeing Contact',
        situation: 'Parents disputing alternate weekends and midweek overnight stays for a 6-year-old.',
        inputsUsed: 'Child Arrangements dispute | First claim | Both willing after MIAMs',
        illustrativeOutcome: 'Eligible: Full £500 grant deducted from joint sessions (£280/session -> nearly 2 free sessions).',
      },
      {
        title: 'Scenario 2: Divorcing Parents (All-Issues)',
        situation: 'Spouses resolving both house equity and school holiday rotas together.',
        inputsUsed: 'All-Issues Mediation (Children + Finances) | First claim',
        illustrativeOutcome: 'Eligible: £500 MoJ contribution reduces total couple joint session costs by £500.',
      },
      {
        title: 'Scenario 3: Adult Children / Finances Only',
        situation: 'Divorcing couple with adult university-age children dividing pensions only.',
        inputsUsed: 'Finances-Only dispute | Zero minor children involved',
        illustrativeOutcome: 'Ineligible for MoJ Voucher; private financial mediation still saves substantially vs Form A court.',
      },
    ],
    sources: [
      { label: 'GOV.UK Family Mediation Voucher Scheme', url: 'https://www.gov.uk/guidance/family-mediation-voucher-scheme' },
      { label: 'FMC Voucher Information', url: 'https://www.familymediationcouncil.org.uk/mediation-voucher-scheme/' },
      { label: 'Check Legal Aid Eligibility (GOV.UK)', url: 'https://www.gov.uk/legal-aid' },
    ],
    faqs: [
      {
        question: 'Do I have to prove low income to claim the £500 mediation voucher?',
        answer: 'No. The MoJ Family Mediation Voucher Scheme is completely non-means-tested. Both parents can qualify regardless of earnings or property equity.',
      },
      {
        question: 'How do I apply for the £500 voucher?',
        answer: 'You do not apply directly to the government. Simply attend your MIAM with an independent FMCA-accredited mediator participating in the scheme, and they submit the claim once joint mediation begins.',
      },
      {
        question: 'Does a financial-only dispute qualify if we have children but already agreed parenting?',
        answer: 'No. To qualify for the MoJ voucher, there must be an active child-related matter discussed in mediation (or an All-Issues dispute). Purely financial cases are ineligible.',
      },
      {
        question: 'Can the £500 be split across two different mediation providers?',
        answer: 'No. Only one £500 voucher contribution is allocated per eligible family dispute across the scheme.',
      },
      {
        question: 'When was the voucher scheme status last verified?',
        answer: 'Voucher scheme rules and FMC administration criteria reflected in this diagnostic were last verified on 14-11-2026.',
      },
    ],
    relatedTools: [
      { slug: 'mediation-cost-calculator', label: 'Mediation vs Court Cost Calculator', summary: 'Model net mediation costs including the £500 grant vs court.' },
      { slug: 'child-arrangements-planner', label: 'Child Arrangements Planner', summary: 'Build a visual 14-day parenting schedule before your first session.' },
      { slug: 'preparation-checklist', label: 'Mediation Preparation Checklist', summary: 'Check what documents to bring to your MIAM assessment.' },
    ],
  },
  'child-arrangements-planner': {
    slug: 'child-arrangements-planner',
    shortTitle: 'Child Arrangements & Shared Parenting Planner',
    guideHeading: 'Designing Practical Parenting Schedules Under Section 8 Principles',
    guideParagraphs: [
      'When separated parents enter mediation without a concrete timetable, discussions frequently get stuck on broad labels like "50/50" or "every other weekend" that mean very different things in practice. Visualising a 14-day cycle on paper allows both parents to inspect school mornings, commute distances, after-school clubs, and handover transitions before deciding what serves the children best.',
      'Under Section 1 and Section 8 of the Children Act 1989, there is no rigid statutory formula dictating how nights must be divided. What matters is the child’s welfare checklist: emotional stability, educational continuity, safe transitions, and each parent’s practical availability. Younger toddlers often thrive on 2-2-3 rotations so gaps between seeing each parent remain short, whereas secondary school children often prefer alternating 7-day blocks or a 2-2-5-5 pattern anchored to fixed weekdays.',
      'Handover design is one of the highest-impact details in reducing parental friction. Routing handovers through school or nursery gates (drop-off by Parent A in the morning, collection by Parent B at 3:15pm) keeps transitions predictable and avoids doorstep tension altogether.',
      'Once you outline a preferred term-time and holiday draft using this planner, an independent FMCA-accredited mediator can help both parents test real-world edge cases (such as bank holiday Mondays, inset days, and Christmas alternating hours) and convert agreed routines into a formal Parenting Plan.',
    ],
    keyTakeaways: [
      '2-2-5-5 gives children fixed Monday-Tuesday and Wednesday-Thursday school nights every week.',
      'School-gate handovers eliminate direct doorstep conflict during term time.',
      'Always agree summer holiday blocks and festive alternating rules alongside term-time rotas.',
      'Agreed Parenting Plans are voluntary; a Consent Order is only needed if legal enforceability is sought.',
    ],
    scenariosHeading: 'Three Worked Shared Parenting Rota Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Primary Age 2-2-5-5 (50/50)',
        situation: 'Parents living 15 minutes apart near the child’s primary school.',
        inputsUsed: '2-2-5-5 cycle | School-gate handovers | Equal holiday split',
        illustrativeOutcome: '7 nights each per fortnight (4 transitions), consistent Monday-Thursday school stability.',
      },
      {
        title: 'Scenario 2: Pre-School Toddler 2-2-3',
        situation: 'Two-year-old needing frequent contact with both working parents.',
        inputsUsed: '2-2-3 cycle | Nursery handovers | Nursery holiday coverage',
        illustrativeOutcome: 'Max gap between seeing either parent is 3 nights while balancing 7/7 overnights.',
      },
      {
        title: 'Scenario 3: Shift-Work 10/4 Pattern',
        situation: 'One parent works 40 miles away with regular Thursday evening and weekend availability.',
        inputsUsed: 'Every other Fri-Mon + Midweek Wed overnight',
        illustrativeOutcome: '4/14 nights (~104/year) preserving strong weekday school involvement and full weekend stays.',
      },
    ],
    sources: [
      { label: 'Children Act 1989 Section 1 Welfare', url: 'https://www.legislation.gov.uk/ukpga/1989/41/section/1' },
      { label: 'GOV.UK Making Child Arrangements', url: 'https://www.gov.uk/looking-after-children-divorce' },
      { label: 'CAFCASS Parenting Plan Guidance', url: 'https://www.cafcass.gov.uk/parent-carer-or-family-member/my-family-involved-private-law-proceedings/help-planning-together-children' },
    ],
    faqs: [
      {
        question: 'Does 50/50 shared care always mean seven consecutive nights on and off?',
        answer: 'No. Equal 7-out-of-14 night sharing can be structured as 2-2-3, 2-2-5-5, or 7/7 alternating weeks depending on children’s ages and commute distances.',
      },
      {
        question: 'Do shared care nights affect child maintenance calculations?',
        answer: 'Yes. Under Child Maintenance Service rules, overnight thresholds at 52, 104, 156, and 175+ nights per year apply staged reductions to statutory maintenance liabilities.',
      },
      {
        question: 'Is a Parenting Plan created in mediation legally binding?',
        answer: 'A Parenting Plan is a written practical commitment, not automatically an enforceable court order. If formal enforceability is required, parents can ask a solicitor to incorporate terms into a Section 8 Consent Order.',
      },
      {
        question: 'What happens if our teenager prefers spending more time at one home during exams?',
        answer: 'Mediators build review clauses into Parenting Plans (or facilitate Child-Inclusive Mediation for ages 10+) so schedules adapt naturally around GCSEs, A-levels, and extracurricular routines.',
      },
      {
        question: 'How should we handle school holidays and Christmas?',
        answer: 'Most UK parenting plans suspend the term-time cycle during holidays, splitting Easter and half-terms equally, dividing the six-week summer into one- or two-week blocks, and alternating Christmas Eve/Day annually.',
      },
    ],
    relatedTools: [
      { slug: 'child-maintenance-estimator', label: 'Child Maintenance Estimator (CMS)', summary: 'See how your chosen overnight count impacts DWP CMS guidelines.' },
      { slug: 'communication-assistant', label: 'BIFF Communication Assistant', summary: 'Send your proposed rota calmly using a de-escalated BIFF message.' },
      { slug: 'voucher-scheme-calculator', label: '£500 Voucher Scheme Checker', summary: 'Check eligibility for government funding toward joint parenting sessions.' },
    ],
  },
  'financial-settlement-calculator': {
    slug: 'financial-settlement-calculator',
    shortTitle: 'Divorce Financial Settlement Scenario Tool',
    guideHeading: 'Organising Assets & Pensions Under Section 25 Matrimonial Causes Act 1973',
    guideParagraphs: [
      'Dividing a lifetime of shared finances during divorce requires clarity on two separate balance sheets: immediately liquid or property capital (the family home, buy-to-let equity, savings, ISAs, less debts) and deferred retirement assets (workplace defined contribution pots and final salary defined benefit Cash Equivalent Transfer Values, or CEVs). Mixing these together without care can leave one spouse cash-rich but retirement-poor, or vice versa.',
      'This scenario tool helps separating spouses test illustrative outcomes before attending financial mediation. Under Section 25 of the Matrimonial Causes Act 1973, England and Wales family courts apply an equal sharing starting point to matrimonial assets accrued during marriage, adjusted where necessary for minor children’s housing needs, earning disparities, health, and marriage length.',
      'A common decision in mediation is whether to pursue Pension Sharing (splitting pension pots directly via court Pension Sharing Orders so both spouses hold retirement security) versus Pension Offsetting (one spouse keeps their pension intact while the other receives a larger share of house equity or savings). Because £1 of tax-free home equity is immediately spendable while £1 of pension fund is taxed on withdrawal in retirement, offsetting calculations often require specialist actuarial PODE advice.',
      'Any balance sheet modeled here is purely illustrative. During financial mediation, your independent FMCA mediator guides open Form E-style disclosure and documents agreed terms into an Open Financial Summary and Memorandum of Understanding for solicitor review and court Consent Order sealing (Form D81).',
    ],
    keyTakeaways: [
      'Always gather current CEV / CETV pension valuations before comparing pensions against home equity.',
      'Include all unsecured debts, credit cards, and car finance to reflect true net matrimonial wealth.',
      'Housing needs of dependent children take statutory priority over mathematical 50/50 splits.',
      'Only a court-sealed Financial Remedy Consent Order (Form D81) delivers a legally binding clean break.',
    ],
    scenariosHeading: 'Three Worked Financial Settlement Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Clean Break Equal Split (50/50)',
        situation: 'Dual-income couple selling £180k home equity with £20k savings and £100k combined pensions.',
        inputsUsed: '£200k capital + £100k pensions | Separate 50/50 split mode',
        illustrativeOutcome: 'Each spouse receives £100k liquid capital + £50k pension entitlement.',
      },
      {
        title: 'Scenario 2: Pension Offsetting Housing Buyout',
        situation: 'Spouse A keeps £120k final salary pension; Spouse B prioritises staying in home with £200k equity.',
        inputsUsed: '£200k equity + £120k pension | Offsetting mode at 50/50 overall value',
        illustrativeOutcome: 'Spouse B retains £160k house equity; Spouse A keeps £120k pension + £40k equity.',
      },
      {
        title: 'Scenario 3: Needs-Led Housing Split (65/35)',
        situation: 'Long marriage where main carer requires higher capital deposit for children’s housing.',
        inputsUsed: '£150k equity + £50k pensions | 65/35 needs-based adjustment',
        illustrativeOutcome: 'Primary carer receives £97.5k capital + £32.5k pension share to secure family home.',
      },
    ],
    sources: [
      { label: 'Matrimonial Causes Act 1973 s.25', url: 'https://www.legislation.gov.uk/ukpga/1973/18/section/25' },
      { label: 'GOV.UK Financial Settlement Overview', url: 'https://www.gov.uk/money-property-when-relationship-ends' },
      { label: 'Pensions Advisory Group (PAG)', url: 'https://www.nuffieldfoundation.org/project/pensions-on-divorce' },
    ],
    faqs: [
      {
        question: 'Does this calculator tell me what a family judge will award?',
        answer: 'No. This tool models arithmetic scenarios only. Judicial discretion under Section 25 MCA 1973 weighs housing needs, children, earning capacities, age, and non-matrimonial assets.',
      },
      {
        question: 'Why are pensions treated separately from house equity?',
        answer: 'Pensions represent future taxable income locked until retirement age, whereas house equity is tax-free accessible capital today. Treating them side-by-side highlights potential retirement imbalances.',
      },
      {
        question: 'Are pre-marital assets or post-separation inheritances automatically split 50/50?',
        answer: 'Not automatically. Non-matrimonial assets may be ring-fenced where both parties’ and children’s housing needs can be met from matrimonial capital, though legal advice should verify specifics.',
      },
      {
        question: 'Can unmarried cohabiting couples use Section 25 MCA splits?',
        answer: 'No. Unmarried couples do not have claims over each other’s pensions or spousal maintenance under the Matrimonial Causes Act 1973; property is governed by TOLATA 1996 legal and beneficial ownership rules.',
      },
      {
        question: 'How do we make our agreed financial split legally binding?',
        answer: 'Your FMCA mediator records terms into an Open Financial Summary and Memorandum of Understanding, which a solicitor converts into a Consent Order (with Form D81) sealed by the Family Court.',
      },
    ],
    relatedTools: [
      { slug: 'home-equity-calculator', label: 'Family Home Equity Calculator', summary: 'Compute net house equity after mortgage and agent fees first.' },
      { slug: 'preparation-checklist', label: 'Mediation Preparation Checklist', summary: 'Gather the exact bank, mortgage, and CEV documents for Form E disclosure.' },
      { slug: 'mediation-cost-calculator', label: 'Mediation vs Court Cost Calculator', summary: 'Compare mediation costs against contested Form A court fees.' },
    ],
  },
  'child-maintenance-estimator': {
    slug: 'child-maintenance-estimator',
    shortTitle: 'Child Maintenance Estimator (CMS Formula)',
    guideHeading: 'How UK Child Maintenance Service (CMS) Calculations Work',
    guideParagraphs: [
      'Child maintenance supports everyday living costs (food, clothing, housing utilities) when parents separate. Under the Child Support Act 1991 and current Department for Work and Pensions (DWP) Child Maintenance Service (CMS) statutory rules, maintenance liability is calculated using the paying parent’s gross weekly income, the number of qualifying children, other children living in the paying parent’s household, and the annual number of overnight stays.',
      'For paying parents earning between £200 and £800 gross per week (roughly £10,400 to £41,600 per year), the CMS Basic Rate applies 12% for 1 child, 16% for 2 children, and 19% for 3 or more children. Where gross weekly income sits between £800 and the statutory £3,000 weekly cap (£156,000/year), the Basic Plus tier applies 9%, 12%, and 15% respectively on earnings above £800/week.',
      'Shared care overnights play a decisive role in reducing maintenance obligations: 52 to 103 nights per year reduces payments by 1/7th; 104 to 155 nights by 2/7ths; 156 to 174 nights by 3/7ths; and 175+ nights (50/50 shared care) reduces liability by 50% plus £7 per week per qualifying child. Note that if care is genuinely 50/50 equally shared on a day-to-day basis as well as overnight, neither parent may have statutory CMS liability under DWP rules.',
      'Most separating parents prefer negotiating a tailored Family-Based Arrangement in family mediation rather than using the CMS Collect & Pay service (which levies collection surcharges). Knowing the official CMS benchmark helps both parents anchor discussions realistically.',
    ],
    keyTakeaways: [
      'Basic Rate: 12% (1 child), 16% (2 children), 19% (3+ children) on gross income up to £800/week.',
      'Shared care reductions begin at 52 overnight stays per year (1 night per week average).',
      'Family-Based Arrangements agreed in mediation avoid CMS Collect & Pay administrative fees.',
      'Use GOV.UK’s official CMS calculator to incorporate HMRC pension contributions and special expenses.',
    ],
    scenariosHeading: 'Three Worked Child Maintenance Scenarios',
    scenarios: [
      {
        title: 'Scenario 1: Basic Rate + Alternate Weekends',
        situation: 'Paying parent earns £36,400/yr (£700/wk) with 2 children staying 80 nights/year.',
        inputsUsed: '£700/wk x 16% = £112/wk, minus 1/7th (52-103 nights)',
        illustrativeOutcome: '£96/week (~£416/month) statutory benchmark.',
      },
      {
        title: 'Scenario 2: Equal 50/50 Nights (182 nights)',
        situation: 'Paying parent earns £52,000/yr (£1,000/wk) with 1 child on a 2-2-5-5 rota.',
        inputsUsed: 'Basic/Plus £114/wk minus 50% and £7 deduction for 175+ nights',
        illustrativeOutcome: '£50/week (~£217/month) benchmark (or £0 if equal day-to-day care applies).',
      },
      {
        title: 'Scenario 3: Relevant Other Child in Household',
        situation: 'Paying parent earns £41,600/yr (£800/wk) with 1 qualifying child and 1 child in new household.',
        inputsUsed: '£800 less 11% deduction (£712) x 12%, zero shared care nights',
        illustrativeOutcome: '£85/week (~£368/month) benchmark.',
      },
    ],
    sources: [
      { label: 'GOV.UK Child Maintenance Calculator', url: 'https://www.gov.uk/calculate-child-maintenance' },
      { label: 'How CMS Works Out Maintenance', url: 'https://www.gov.uk/how-child-maintenance-is-worked-out' },
      { label: 'Family Mediation Council', url: 'https://www.familymediationcouncil.org.uk/' },
    ],
    faqs: [
      {
        question: 'Does the Child Maintenance Service use gross or net after-tax income?',
        answer: 'The CMS uses gross taxable income (before income tax and National Insurance), minus approved pension contributions and relevant deductions for other dependent children.',
      },
      {
        question: 'Do we have to use the Child Maintenance Service if we agree in mediation?',
        answer: 'No. Parents are encouraged to agree a direct Family-Based Arrangement in mediation, which carries zero CMS administrative surcharges.',
      },
      {
        question: 'What if day-to-day care is completely 50/50 between both parents?',
        answer: 'Under CMS regulations, if both parents share care equally both overnight (175+ nights) and in day-to-day responsibility, neither parent may be treated as a paying parent for CMS purposes.',
      },
      {
        question: 'Does child maintenance include school fees or uniform extras?',
        answer: 'Standard CMS payments cover everyday living costs. School trips, uniforms, or private tuition fees are normally negotiated separately inside a mediation Parenting Plan or Consent Order.',
      },
      {
        question: 'When does statutory child maintenance end?',
        answer: 'Usually when the child turns 16, or up to age 20 if they remain in approved full-time non-advanced education (such as A-levels or BTECs) and Child Benefit remains payable.',
      },
    ],
    relatedTools: [
      { slug: 'child-arrangements-planner', label: 'Child Arrangements Planner', summary: 'Calculate exact annual overnight stays from a 14-day parenting rota.' },
      { slug: 'financial-settlement-calculator', label: 'Financial Settlement Scenario Tool', summary: 'Model overall asset division alongside ongoing household affordability.' },
      { slug: 'voucher-scheme-calculator', label: '£500 Voucher Scheme Checker', summary: 'See if your child arrangements mediation qualifies for the MoJ grant.' },
    ],
  },
  'preparation-checklist': {
    slug: 'preparation-checklist',
    shortTitle: 'Mediation Preparation Checklist',
    guideHeading: 'Preparing Effectively for Your MIAM and Joint Mediation Sessions',
    guideParagraphs: [
      'Arriving prepared for family mediation reduces session count, prevents costly adjournments, and keeps discussions calm and factual. Many separating clients delay booking an initial Mediation Information and Assessment Meeting (MIAM) because they assume they must collate 12 months of bank statements and formal pension valuations beforehand. In reality, your initial MIAM is a confidential individual conversation requiring only basic photo ID and a summary of your priorities.',
      'Once both participants agree to move forward into joint mediation, preparation splits cleanly into two tracks. For Child Arrangements, bringing local school term dates, work shift schedules, and realistic handover proposals allows an independent FMCA mediator to help parents construct a balanced Parenting Plan in 1 to 2 joint sessions.',
      'For Financial Mediation, preparation follows the structure of Court Form E (Financial Statement). Gathering 12 months of statements for all sole and joint accounts, current mortgage redemption certificates, three estate agent valuations, debt balances, and pension Cash Equivalent Transfer Values (CETVs) enables transparent Open Financial Disclosure.',
      'Because pension providers in the UK can take 4 to 10 weeks to issue formal CEV statements (particularly public sector schemes like NHS, Teachers, or Civil Service pensions), requesting your CEV immediately after your MIAM prevents needless delays to settlement.',
    ],
    keyTakeaways: [
      'Initial MIAM assessments require only photo ID and any existing court orders.',
      'Request pension Cash Equivalent Values (CETVs) early, as providers can take 6+ weeks.',
      'Obtain three local estate agent appraisals and a current mortgage redemption figure for property.',
      'Separate factual financial disclosure from emotional settlement proposals before joint meetings.',
    ],
    scenariosHeading: 'Three Worked Session Preparation Profiles',
    scenarios: [
      {
        title: 'Scenario 1: Urgent Pre-Court MIAM',
        situation: 'Parent seeking Form C100 sign-off or mediation invitation within 48 hours.',
        inputsUsed: 'Photo ID + ex-partner contact details + summary of school/holiday dispute',
        illustrativeOutcome: 'Single 45-minute confidential video MIAM completed; no financial paperwork needed.',
      },
      {
        title: 'Scenario 2: Joint Financial Disclosure',
        situation: 'Married couple starting Form E-style property and pension negotiations.',
        inputsUsed: '12 months bank statements + mortgage statement + 3 valuations + pension CEVs',
        illustrativeOutcome: 'Clean Open Financial Summary compiled within 2 sessions, cutting solicitor fees.',
      },
      {
        title: 'Scenario 3: Self-Employed All-Issues',
        situation: 'Business owner resolving co-parenting and company asset division.',
        inputsUsed: '2 years SA302s/company accounts + school timetable + personal debt schedule',
        illustrativeOutcome: 'Structured disclosure avoids forensic court delays while protecting parenting continuity.',
      },
    ],
    sources: [
      { label: 'GOV.UK Financial Remedy Forms & Form E', url: 'https://www.gov.uk/government/collections/financial-remedy-forms' },
      { label: 'FMC Mediation Preparation Advice', url: 'https://www.familymediationcouncil.org.uk/family-mediation/' },
      { label: 'Form C100 Application Notes', url: 'https://www.gov.uk/government/publications/form-c100-application-under-the-children-act-1989-for-a-child-arrangements-prohibited-steps-specific-issue-section-8-order-or-to-vary-or-discharge' },
    ],
    faqs: [
      {
        question: 'Do I need all my bank statements ready before booking a MIAM?',
        answer: 'No. The MIAM is a confidential 45-to-60-minute assessment meeting focused on safety screening, suitability, and process explanation. Financial documents are gathered afterward if joint financial mediation proceeds.',
      },
      {
        question: 'What if I think my ex-partner is hiding savings or crypto accounts?',
        answer: 'Both parties sign an Agreement to Mediate committing to full and frank financial disclosure. If credible non-disclosure concerns remain unresolved, mediation pauses so a solicitor can advise on court disclosure powers.',
      },
      {
        question: 'How long do pension CEV valuations take to arrive?',
        answer: 'Defined contribution workplace pensions often arrive in 2 to 4 weeks, whereas public sector final salary schemes can take 6 to 12 weeks. Request them as early as possible.',
      },
      {
        question: 'What if we have no written agreement yet on who stays in the home?',
        answer: 'Still bring current mortgage, utility, and household income figures so temporary interim bill-sharing can be placed on the first joint session agenda.',
      },
      {
        question: 'Should I attend mediation with a solicitor present?',
        answer: 'Usually spouses attend mediation directly with the mediator and consult their own solicitors between sessions. Solicitor-assisted (hybrid) mediation is also available in complex high-asset cases.',
      },
    ],
    relatedTools: [
      { slug: 'mediation-cost-calculator', label: 'Mediation vs Court Cost Calculator', summary: 'Budget MIAM and joint session fees accurately before booking.' },
      { slug: 'home-equity-calculator', label: 'Family Home Equity Calculator', summary: 'Use your mortgage redemption and valuations to compute net equity.' },
      { slug: 'financial-settlement-calculator', label: 'Financial Settlement Scenario Tool', summary: 'Plug disclosed assets and pensions into illustrative settlement models.' },
    ],
  },
  'communication-assistant': {
    slug: 'communication-assistant',
    shortTitle: 'Co-Parenting Communication Assistant (BIFF)',
    guideHeading: 'De-Escalating High-Conflict Co-Parenting Messages Using the BIFF Framework',
    guideParagraphs: [
      'After separation, routine practical messages about school shoes, Sunday return timings, or summer holiday passports frequently ignite bitter multi-paragraph arguments. When emails or WhatsApp threads slip into accusations ("you always", "you are selfish"), the recipient instinctively defends themselves rather than answering the practical question, escalating stress for both parents and any children overhearing conflict.',
      'Family mediators across the UK widely recommend the BIFF method developed by dispute-resolution specialist Bill Eddy: keep every co-parenting message Brief, Informative, Friendly, and Firm. A BIFF response removes historical grievances, focuses strictly on one logistical issue, offers a constructive practical proposal, and sets a polite, clear timeframe for reply.',
      'Crucially, adopting a calm BIFF communication style also protects your position if parenting messages are ever reviewed later during mediation, CAFCASS safeguarding interviews, or Section 8 family court applications. Judges and mediators consistently look favourably on the parent who communicates neutrally and keeps focus strictly on children’s routines.',
      'Important Safeguarding Limit: BIFF communication tools are designed for everyday co-parenting friction and scheduling disagreements. Where domestic abuse, coercive control, threats, or intimidation exist, joint communication or direct mediation may be unsafe. Always prioritise personal safety: call 999 in emergencies or contact the 24-hour Freephone National Domestic Abuse Helpline on 0808 2000 247.',
    ],
    keyTakeaways: [
      'Brief: Keep messages to 3 to 5 short sentences focused on one topic only.',
      'Informative: Stick to verifiable dates, times, receipts, and school logistics; cut emotional blame.',
      'Friendly: Open and close politely to lower defensive reactions without conceding boundaries.',
      'Firm: State a clear response deadline and invite a simple yes/no or alternative option.',
    ],
    scenariosHeading: 'Three Worked BIFF Co-Parenting Rewrites',
    scenarios: [
      {
        title: 'Scenario 1: Late Sunday Handovers',
        situation: 'Ex-partner repeatedly returns children 45 minutes late without texting.',
        inputsUsed: 'Emotional blame removed; polite confirmation of 6:00pm term-time boundary',
        illustrativeOutcome: 'Calm 3-sentence text setting clear 5:00pm traffic-update expectation.',
      },
      {
        title: 'Scenario 2: August Passport Request',
        situation: 'Parent requesting holiday dates without triggering threats over court orders.',
        inputsUsed: 'Neutral date proposal (10-17 Aug) + transparent collection request + Friday deadline',
        illustrativeOutcome: 'Creates clear written paper trail demonstrating cooperative planning.',
      },
      {
        title: 'Scenario 3: Shared School Expense',
        situation: 'Sharing £68 cost of winter school shoes and PE kit fairly.',
        inputsUsed: 'Fact-based receipt total + option to split £34 or swap for winter coat cost',
        illustrativeOutcome: 'Constructive practical request free from personal spending criticism.',
      },
    ],
    sources: [
      { label: 'CAFCASS Co-Parenting & Separation Support', url: 'https://www.cafcass.gov.uk/parent-carer-or-family-member/my-family-involved-private-law-proceedings/resources-help-you-make-arrangements-are-your-childs-best-interests/supporting-your-child-through-divorce-and-separation' },
      { label: 'GOV.UK Domestic Abuse Support', url: 'https://www.gov.uk/guidance/domestic-abuse-how-to-get-help' },
      { label: 'Family Mediation Council', url: 'https://www.familymediationcouncil.org.uk/' },
    ],
    faqs: [
      {
        question: 'Is anything I type into this BIFF assistant saved or shared?',
        answer: 'No. Everything runs locally inside your web browser. Zero text, names, or messages are transmitted to external servers or stored.',
      },
      {
        question: 'What does BIFF stand for in co-parenting?',
        answer: 'BIFF stands for Brief, Informative, Friendly, and Firm - a structured conflict de-escalation communication model widely used by family mediators.',
      },
      {
        question: 'Can we still use family mediation if we cannot speak directly without arguing?',
        answer: 'Yes. Through shuttle mediation, an independent FMCA mediator places parents in separate physical or virtual rooms and moves between you so you never have to speak directly.',
      },
      {
        question: 'What if the other parent sends abusive or coercive messages?',
        answer: 'Do not engage in conflict or attempt mediation where domestic abuse is present. Call 999 if in immediate danger, contact 0808 2000 247, and save screenshots as evidence for statutory MIAM exemptions or protective injunctions.',
      },
      {
        question: 'Should we agree a co-parenting communication rule inside our Parenting Plan?',
        answer: 'Yes. Many mediated Parenting Plans designate one agreed channel (such as email or a co-parenting app) and set 48-hour non-urgent reply expectations.',
      },
    ],
    relatedTools: [
      { slug: 'child-arrangements-planner', label: 'Child Arrangements Planner', summary: 'Visualise clear handover times and term-time schedules to share calmly.' },
      { slug: 'preparation-checklist', label: 'Mediation Preparation Checklist', summary: 'Prepare calmly for an individual MIAM or shuttle session.' },
      { slug: 'voucher-scheme-calculator', label: '£500 Voucher Scheme Checker', summary: 'Check if your parenting mediation qualifies for the MoJ grant.' },
    ],
  },
};
