import { FAQItem } from '../types';

export interface AnswerHubTableRow {
  topic: string;
  mediationRule: string;
  statutoryRef: string;
}

export interface AnswerHub {
  slug: string;
  categoryName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  blufSummary: string;
  tableRows: AnswerHubTableRow[];
  relatedToolSlug: string;
  relatedToolLabel: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  relatedBlogSlug: string;
  relatedBlogLabel: string;
  faqs: FAQItem[];
}

export const SITE1_ANSWER_HUBS: AnswerHub[] = [
  {
    slug: 'family-mediation-explained',
    categoryName: 'Family Mediation Explained',
    title: 'How UK Family Mediation Works: Roles, Privacy & Expectations',
    metaTitle: 'How UK Family Mediation Works | Alderton Answers',
    metaDescription: '10 essential Q&As explaining what happens in family mediation, mediator impartiality, confidentiality limits, voluntary rules, and session timelines.',
    blufSummary: 'In England and Wales, family mediation is a voluntary, confidential process led by an independent FMCA-accredited mediator. The mediator facilitates structured discussions around children, housing, and finances without imposing rulings or giving legal advice. Most families explore proposals over 2 to 4 sessions before seeking independent solicitor review.',
    tableRows: [
      { topic: 'Process Control', mediationRule: 'Parents or spouses reach mutual decisions', statutoryRef: 'Voluntary Participation' },
      { topic: 'Confidentiality', mediationRule: 'Without-prejudice proposals (safeguarding limits apply)', statutoryRef: 'FMC Code of Conduct' },
      { topic: 'Legal Binding Status', mediationRule: 'Written MOU/Parenting Plan sealed via Consent Order', statutoryRef: 'Form D81 / Section 8' },
    ],
    relatedToolSlug: 'preparation-checklist',
    relatedToolLabel: 'Mediation Preparation Checklist',
    relatedServiceSlug: 'miam-assessment',
    relatedServiceLabel: 'MIAM Assessment Guidance',
    relatedBlogSlug: 'when-is-miam-legally-required-c100-form-a',
    relatedBlogLabel: 'When Is a MIAM Required?',
    faqs: [
      {
        question: 'What does family mediation actually involve from start to finish?',
        answer: 'Mediation begins with separate individual assessment meetings (MIAMs) for safety screening and suitability checks, followed by joint or shuttle sessions where an independent FMCA mediator helps both participants evaluate practical options and record agreed proposals.',
      },
      {
        question: 'Is family mediation mandatory in England and Wales?',
        answer: 'No. Mediation itself is strictly voluntary. However, attending an initial individual MIAM is usually required for an applicant before filing Form C100 or Form A in court unless a valid evidenced statutory exemption applies.',
      },
      {
        question: 'Can a family mediator take sides or decide who is right?',
        answer: 'No. Independent FMCA mediators are strictly impartial and do not judge past behaviour or impose rulings. Their role is to structure fair, balanced dialogue and reality-test proposals neutrally.',
      },
      {
        question: 'Are mediation conversations completely confidential?',
        answer: 'Settlement discussions and proposals are protected by without-prejudice confidentiality so they cannot be used against you in court. Confidentiality only lifts if a child-safety or safeguarding risk requires reporting, or for open factual financial disclosures.',
      },
      {
        question: 'How long does family mediation typically take to complete?',
        answer: 'Most parenting or financial disputes settle across 2 to 4 joint sessions lasting 90 minutes each, spanning roughly 4 to 8 weeks compared to 12 to 18 months for contested court hearings.',
      },
      {
        question: 'Do I have to sit in the same room as my former partner?',
        answer: 'No. Your initial MIAM is always individual, and joint sessions can run as shuttle mediation in separate virtual breakout rooms or separate meeting rooms whenever direct contact feels uncomfortable.',
      },
      {
        question: 'What happens at the very first MIAM appointment?',
        answer: 'The mediator checks safety and domestic abuse screening privately, explains costs and the £500 MoJ voucher scheme, listens to your key issues, and explores whether inviting the other party is suitable.',
      },
      {
        question: 'Do I need to instruct a solicitor before booking mediation?',
        answer: 'No. You can book an introduction directly. However, obtaining independent legal advice from a family solicitor is recommended alongside mediation and before sealing any Consent Order.',
      },
      {
        question: 'What documents should I bring to my first mediation session?',
        answer: 'Bring photo ID and any existing court orders to your MIAM. Financial disclosure papers (bank statements, mortgage balances, pension CEVs) are only needed once joint financial sessions proceed.',
      },
      {
        question: 'What happens if we cannot agree during joint mediation?',
        answer: 'If mediation stops without full agreement, any partial progress can still be noted, and your FMCA mediator can issue certified Form C100 (page 9) or Form A (page 4) paperwork valid for 4 months.',
      },
    ],
  },
  {
    slug: 'child-arrangements-parenting',
    categoryName: 'Child Arrangements & Parenting',
    title: 'Child Arrangements, Holidays & Shared Parenting: Common Questions',
    metaTitle: 'Child Arrangements & Parenting Q&A | Alderton',
    metaDescription: '10 clear answers on where children live, 50/50 rotas, school choices, passports, summer holidays, grandparents, and Parenting Plans in England and Wales.',
    blufSummary: 'Under the Children Act 1989, children’s welfare is the paramount consideration. Mediation empowers separated parents in England and Wales to build tailored weekday rotas, holiday calendars, and school-choice agreements collaboratively through an independent FMCA mediator, avoiding stressful courtroom applications under Section 8.',
    tableRows: [
      { topic: 'Legal Priority', mediationRule: 'Child welfare checklist guides all discussions', statutoryRef: 'Children Act 1989 s.1' },
      { topic: 'Government Grant', mediationRule: 'Up to £500 toward joint sessions (excl. MIAM)', statutoryRef: 'MoJ Voucher Scheme' },
      { topic: 'Court Form', mediationRule: 'Signed Form C100 (page 9) valid 4 months', statutoryRef: 'FPR 2010 Part 3' },
    ],
    relatedToolSlug: 'child-arrangements-planner',
    relatedToolLabel: 'Child Arrangements Planner',
    relatedServiceSlug: 'child-arrangements',
    relatedServiceLabel: 'Child Arrangements Mediation',
    relatedBlogSlug: 'how-to-agree-50-50-parenting-rota-mediation',
    relatedBlogLabel: 'Agreeing a 50/50 Parenting Rota',
    faqs: [
      {
        question: 'How do separated parents decide where children primarily live?',
        answer: 'Parents discuss work availability, school commutes, sibling stability, and caregiving history in mediation. Living arrangements can designate one primary home with generous stays or shared care across both homes.',
      },
      {
        question: 'Does 50/50 shared parenting require exact seven-night blocks?',
        answer: 'No. Many UK families use 2-2-3 rotations for younger children or 2-2-5-5 fixed school-week schedules so children keep regular weekday routines while spending equal nights with both parents.',
      },
      {
        question: 'How are summer holidays and half-terms divided in mediation?',
        answer: 'Parents commonly suspend normal term-time rotas during holidays, splitting Easter and half-terms evenly and dividing the six-week summer break into alternating one- or two-week blocks.',
      },
      {
        question: 'Can we alternate Christmas Eve and Christmas Day each year?',
        answer: 'Yes. Alternating festive years (for instance, Parent A has Christmas Eve/morning in even years with a 2:00pm handover, reversing in odd years) works smoothly for most families.',
      },
      {
        question: 'What is the status of a written Parenting Plan?',
        answer: 'A Parenting Plan is a clear written practical guide agreed by both parents. It is not automatically a court order, though parents can instruct solicitors to formalise terms by consent if needed.',
      },
      {
        question: 'How do parents resolve school selection disagreements?',
        answer: 'Changing schools requires agreement from every holder of Parental Responsibility. Mediation compares catchment travel, wraparound care, and Ofsted profiles ahead of council admission cutoffs.',
      },
      {
        question: 'Can children share their own wishes during mediation?',
        answer: 'Yes. With both parents’ written consent, Child-Inclusive Mediation allows children aged around 10 and older to speak confidentially with a specially qualified CIM practitioner.',
      },
      {
        question: 'Who keeps the children’s passports after separation?',
        answer: 'Parenting Plans typically nominate one parent to retain passports safely while guaranteeing timely release (for example, 14 days before agreed trips) upon sharing flight details.',
      },
      {
        question: 'Can grandparents’ contact time be protected through mediation?',
        answer: 'Yes. Parents regularly include extended family visits inside holiday schedules, and grandparents can sometimes join targeted sessions with both parents’ consent.',
      },
      {
        question: 'How can handovers reduce conflict between separated parents?',
        answer: 'Scheduling handovers at school or nursery gates removes doorstep tension altogether, ensuring children never witness adult friction during transitions.',
      },
    ],
  },
  {
    slug: 'mediation-costs-vouchers-legal-aid',
    categoryName: 'Mediation Costs, Vouchers & Legal Aid',
    title: 'Family Mediation Fees, £500 MoJ Vouchers & Legal Aid Explained',
    metaTitle: 'Mediation Costs, £500 Vouchers & Legal Aid Q&A',
    metaDescription: '10 clear Q&As on MIAM fees, joint session costs, who pays, MoJ £500 Family Mediation Voucher eligibility rules, and Legal Aid checks.',
    blufSummary: 'Individual MIAM assessments typically cost £120 to £160 per person, with joint 90-minute sessions around £130 to £160 per person. Families resolving child disputes can access up to £500 from the non-means-tested MoJ Family Mediation Voucher Scheme toward joint sessions (never MIAM fees), last verified 14-11-2026.',
    tableRows: [
      { topic: 'Initial MIAM Fee', mediationRule: '£120 - £160 per person (excluded from voucher)', statutoryRef: 'FMC Fee Standards' },
      { topic: 'MoJ £500 Voucher', mediationRule: 'Non-means-tested grant for child joint sessions', statutoryRef: 'MoJ / FMC Scheme' },
      { topic: 'Legal Aid Funding', mediationRule: '100% free if financially eligible with LAA mediator', statutoryRef: 'LAA Means Assessment' },
    ],
    relatedToolSlug: 'voucher-scheme-calculator',
    relatedToolLabel: '£500 Voucher Scheme Checker',
    relatedServiceSlug: 'miam-assessment',
    relatedServiceLabel: 'MIAM Fees & Process',
    relatedBlogSlug: 'when-is-miam-legally-required-c100-form-a',
    relatedBlogLabel: 'MIAM Cost & Exemption Rules',
    faqs: [
      {
        question: 'What is the typical cost of an individual MIAM assessment?',
        answer: 'Across England and Wales, private individual MIAM consultations with an FMCA-accredited mediator usually cost between £120 and £160 per person.',
      },
      {
        question: 'Can the £500 MoJ voucher pay for my initial MIAM appointment?',
        answer: 'No. Under Ministry of Justice rules (last checked 14-11-2026), the £500 contribution can only be applied toward subsequent joint mediation sessions, never initial MIAM fees.',
      },
      {
        question: 'Who is eligible for the £500 Family Mediation Voucher Scheme?',
        answer: 'Families mediating disputes involving child arrangements (or All-Issues matters covering both children and finances) qualify without any means or income test, subject to one claim per family.',
      },
      {
        question: 'Who pays for family mediation sessions: one person or both?',
        answer: 'Participants usually pay their own individual MIAM and split joint session fees 50/50, although couples may freely agree for one higher-earning partner to cover both shares.',
      },
      {
        question: 'How does Legal Aid work for family mediation?',
        answer: 'If you pass Legal Aid financial eligibility checks with a Legal Aid Agency contracted mediator, your MIAM, all joint mediation sessions, and even your ex-partner’s initial session are funded.',
      },
      {
        question: 'Do purely financial divorces qualify for the £500 MoJ voucher?',
        answer: 'No. Purely financial or property disputes without any child-related mediation element do not qualify for the £500 child voucher scheme.',
      },
      {
        question: 'How much does a full mediation process cost compared to court?',
        answer: 'Private joint mediation commonly totals £600 to £1,200 per couple (less after any voucher), whereas contested court proceedings routinely reach £15,000 to £35,000+ per party.',
      },
      {
        question: 'Are shuttle mediation sessions charged at a higher fee?',
        answer: 'No. Standard shuttle arrangements in separate rooms or breakout video rooms are typically provided within normal session tariffs.',
      },
      {
        question: 'Does the mediation fee cover drafting a legally binding Consent Order?',
        answer: 'Mediator fees cover preparing your Memorandum of Understanding and Open Financial Summary. Solicitors quote separately to convert those documents into a sealed Consent Order (Form D81).',
      },
      {
        question: 'Do we pay extra for an urgent court certificate sign-off?',
        answer: 'Where mediation is unsuitable or declined after your individual assessment, court form signing on Form C100 or Form A is normally included within standard assessment administration.',
      },
    ],
  },
  {
    slug: 'difficult-relationships-shuttle-mediation',
    categoryName: 'High Conflict & Safeguarding',
    title: 'High-Conflict Separation, Safeguarding & Shuttle Mediation Q&A',
    metaTitle: 'High-Conflict & Shuttle Mediation Q&A | Alderton',
    metaDescription: '10 essential answers on shuttle mediation, power imbalances, coercive control screening, domestic abuse exemptions, and calling 999 or 0808 2000 247.',
    blufSummary: 'Mediation is strictly unsuitable where active domestic abuse, coercive control, or child protection dangers exist. Every participant undergoes confidential individual safeguarding screening first. In immediate danger call 999, or contact the National Domestic Abuse Helpline on 0808 2000 247. Where safe, shuttle mediation keeps high-conflict couples completely separate.',
    tableRows: [
      { topic: 'Emergency Safety', mediationRule: 'Mediation halts immediately; court exemption applies', statutoryRef: '999 / 0808 2000 247' },
      { topic: 'Separate Rooms', mediationRule: 'Shuttle mediation (never share same room)', statutoryRef: 'FMC Safeguarding Protocol' },
      { topic: 'Exemption Proof', mediationRule: 'Police, MARAC, medical, or injunction evidence', statutoryRef: 'FPR 2010 Part 3' },
    ],
    relatedToolSlug: 'communication-assistant',
    relatedToolLabel: 'Co-Parenting BIFF Assistant',
    relatedServiceSlug: 'miam-assessment',
    relatedServiceLabel: 'Confidential MIAM Screening',
    relatedBlogSlug: 'parents-disagree-taking-child-abroad-holiday-mediation',
    relatedBlogLabel: 'Managing High-Conflict Deadlocks',
    faqs: [
      {
        question: 'Is mediation safe or mandatory if there has been domestic abuse?',
        answer: 'Mediation is never compulsory where domestic abuse or coercive control is present. In emergencies call 999 or the 24-hour National Domestic Abuse Helpline on 0808 2000 247. Evidenced abuse qualifies you for direct MIAM exemption.',
      },
      {
        question: 'How does shuttle mediation work if we cannot bear speaking directly?',
        answer: 'In shuttle mediation, participants sit in separate physical rooms or separate encrypted video breakout rooms while the independent FMCA mediator moves calmly between each party.',
      },
      {
        question: 'How do mediators handle power imbalances between spouses?',
        answer: 'Individual MIAM screening detects intimidation or financial dominance early. Mediators use structured turn-taking, shuttle formats, or hybrid solicitor-assisted mediation to ensure fair participation, or halt mediation if unsafe.',
      },
      {
        question: 'What if one partner refuses to communicate or reply at all?',
        answer: 'The assigned mediator sends a neutral written invitation. If the other partner declines or ignores reasonable contact, your mediator issues signed Form C100 or Form A certification so you can apply to court.',
      },
      {
        question: 'How can co-parents stop daily WhatsApp arguments?',
        answer: 'Adopting the Brief, Informative, Friendly, and Firm (BIFF) structure keeps messages short, polite, and restricted to one practical child-care issue at a time.',
      },
      {
        question: 'Can a mediator compel someone to answer difficult financial questions?',
        answer: 'No. Mediators cannot issue court subpoenas. If a party withholds disclosure or acts in bad faith, mediation closes so solicitors can invoke judicial court powers.',
      },
      {
        question: 'What happens if an existing restraining order or Non-Molestation Order is active?',
        answer: 'Do not breach protective orders. You normally qualify immediately for statutory MIAM exemption when providing order evidence directly with a court application.',
      },
      {
        question: 'Can a support person accompany me to an assessment?',
        answer: 'Tell your mediator during intake if you need accessibility support; individual MIAMs can accommodate reasonable support while keeping joint negotiations focused.',
      },
      {
        question: 'Are allegations discussed in mediation admissible as evidence in court?',
        answer: 'Negotiations are without-prejudice, though safeguarding disclosures involving immediate risk of harm to a child or adult are strictly excluded from confidentiality.',
      },
      {
        question: 'When should we pause mediation for specialist legal injunctions?',
        answer: 'Pause immediately for urgent solicitor advice whenever threats of child abduction, asset dissipation, or physical harassment arise.',
      },
    ],
  },
  {
    slug: 'online-video-mediation-appointments',
    categoryName: 'Online Video & Appointments',
    title: 'Online Video Mediation, Security & Evening Appointment Answers',
    metaTitle: 'Online & Remote Video Mediation Q&A | Alderton',
    metaDescription: '10 helpful answers on secure Zoom/Teams video MIAMs, private shuttle breakout rooms, online privacy, document sharing, and flexible appointment slots.',
    blufSummary: 'The majority of modern MIAMs and joint sessions across England and Wales now operate securely via encrypted video conference. Video mediation delivers full HMCTS court acceptance for Form C100 and Form A while offering private virtual breakout rooms for shuttle mediation and flexible early-evening or Saturday appointments.',
    tableRows: [
      { topic: 'Court Recognition', mediationRule: 'Video MIAMs carry identical HMCTS validity', statutoryRef: 'FPR 2010 Part 3' },
      { topic: 'Shuttle Format', mediationRule: 'Separate encrypted virtual breakout rooms', statutoryRef: 'FMCA Video Standards' },
      { topic: 'Appointment Speed', mediationRule: 'Typical slots within 24 to 48 hours', statutoryRef: 'Remote Scheduling' },
    ],
    relatedToolSlug: 'preparation-checklist',
    relatedToolLabel: 'Session Preparation Checklist',
    relatedServiceSlug: 'miam-assessment',
    relatedServiceLabel: 'Book Online Video MIAM',
    relatedBlogSlug: 'dividing-six-week-summer-holiday-separated-parents',
    relatedBlogLabel: 'Holiday Planning Online',
    faqs: [
      {
        question: 'Do family courts accept signed certificates from an online video MIAM?',
        answer: 'Yes. HMCTS family courts across England and Wales accept Form C100 (page 9) and Form A (page 4) certificates signed by an FMCA mediator following a video MIAM.',
      },
      {
        question: 'Can we still have shuttle mediation on a video call?',
        answer: 'Yes. The mediator places each participant in separate locked virtual waiting/breakout rooms so you never see or hear each other on screen.',
      },
      {
        question: 'Is online video mediation private and secure?',
        answer: 'Encrypted meeting links with passcode protection and host waiting-room locks ensure sessions remain private, and recording mediation sessions is strictly prohibited.',
      },
      {
        question: 'What if I only have a smartphone or tablet instead of a laptop?',
        answer: 'Most video sessions run smoothly on standard iPhones, Android devices, tablets, or laptops with a quiet private room and stable Wi-Fi or 4G/5G connection.',
      },
      {
        question: 'How are financial spreadsheets or Parenting Plans shared on screen?',
        answer: 'Mediators screen-share live balance sheets and draft calendars during sessions so both parties see numbers updated collaboratively in real time.',
      },
      {
        question: 'Are early morning, evening, or Saturday MIAM slots available?',
        answer: 'Yes. Remote video access allows independent mediators to offer flexible weekday evenings and Saturday mornings around work and school runs.',
      },
      {
        question: 'Can one parent join from abroad while the other stays in England?',
        answer: 'Yes. Video mediation connects parents across different UK counties or international time zones efficiently.',
      },
      {
        question: 'What happens if my internet connection drops mid-session?',
        answer: 'Mediators hold backup phone contact details so the meeting pauses politely or reconnects cleanly without losing progress.',
      },
      {
        question: 'Are telephone-only MIAMs permitted in special circumstances?',
        answer: 'Video is preferred so mediators can check ID visually and confirm privacy, though accessibility adjustments can be arranged where needed.',
      },
      {
        question: 'How fast do I receive signed digital PDF court forms after a video MIAM?',
        answer: 'Signed Form C100 or Form A certificates are typically emailed as encrypted PDFs within 24 to 48 hours of completing your assessment.',
      },
    ],
  },
  {
    slug: 'local-east-midlands-mediation',
    categoryName: 'East Midlands Local Mediation',
    title: 'Local Family Mediation & HMCTS Courts Across the East Midlands',
    metaTitle: 'East Midlands Family Mediation Q&A | Alderton',
    metaDescription: '10 local Q&As covering FMCA mediation across Leicestershire, Rutland, Lincolnshire & Nottinghamshire, designated HMCTS courts, and video vs venues.',
    blufSummary: 'Alderton Family Mediation connects separating families across Leicestershire, Rutland, Lincolnshire, and Nottinghamshire with independent FMCA-accredited mediators via secure video consultations and designated local meeting venues. Signed certificates are accepted by Leicester, Nottingham, Lincoln, Grimsby, Peterborough, and Mansfield family courts.',
    tableRows: [
      { topic: 'Leicestershire & Rutland', mediationRule: 'Served via Leicester Combined Court (LE1 6HG)', statutoryRef: 'HMCTS East Midlands' },
      { topic: 'Lincolnshire & Scunthorpe', mediationRule: 'Lincoln (LN5 7PS) & Grimsby Combined Court (DN31 1HX)', statutoryRef: 'Scunthorpe Closed 2017' },
      { topic: 'Nottinghamshire', mediationRule: 'Nottingham (NG2 1EE) & Mansfield (NG19 6EE)', statutoryRef: 'HMCTS Verified' },
    ],
    relatedToolSlug: 'mediation-cost-calculator',
    relatedToolLabel: 'Mediation vs Court Cost Tool',
    relatedServiceSlug: 'child-arrangements',
    relatedServiceLabel: 'East Midlands Locations',
    relatedBlogSlug: 'parent-wants-to-move-50-miles-away-child-arrangements',
    relatedBlogLabel: 'Regional Relocation Mediation',
    faqs: [
      {
        question: 'Which East Midlands counties are covered through your service?',
        answer: 'We connect families across Leicestershire (Leicester, Loughborough, Hinckley), Rutland (Oakham, Uppingham, Ketton), Lincolnshire (Lincoln, Grimsby, Scunthorpe), and Nottinghamshire (Nottingham, Mansfield, Carlton).',
      },
      {
        question: 'Do you operate permanent walk-in chambers in every market town?',
        answer: 'No. We operate as an introductory service providing remote encrypted video consultations alongside introductions to independent mediators using designated regional consultation rooms when in-person sessions are booked.',
      },
      {
        question: 'Which HMCTS family court handles North Lincolnshire and Scunthorpe applications?',
        answer: 'North Lincolnshire and Scunthorpe family proceedings are administered via Great Grimsby Combined Court Centre (Town Hall Square, DN31 1HX) following regional court consolidation.',
      },
      {
        question: 'Where is Mansfield Magistrates’ and County Court located?',
        answer: 'The verified HMCTS address for Mansfield Court is Rosemary Street, Mansfield, NG19 6EE.',
      },
      {
        question: 'Can my former partner and I use mediation if one lives in Leicester and the other in Lincoln?',
        answer: 'Yes. Secure video mediation bridges cross-county distances smoothly without either parent needing motorway travel.',
      },
      {
        question: 'Do Ketton and Oakham families file applications at different courts?',
        answer: 'Oakham and Uppingham typically fall under Leicester Combined Court Centre (LE1 6HG), while Ketton residents often route via Peterborough Combined Court Centre (PE1 1EJ).',
      },
      {
        question: 'How do local parents check if an East Midlands mediator holds FMCA status?',
        answer: 'Every participating independent mediator holds an active Family Mediation Council Accredited (FMCA) registration number verifiable directly on the official FMC register.',
      },
      {
        question: 'Can school holiday handovers be planned around Leicestershire vs Nottinghamshire term dates?',
        answer: 'Yes. Mediators check differing local council half-term and summer holiday dates carefully when drafting Parenting Plans across county borders.',
      },
      {
        question: 'Are in-person rooms available near Leicester or Nottingham if needed?',
        answer: 'Yes. Designated regional consultation rooms can be arranged by prior booking alongside fast-track remote video appointments.',
      },
      {
        question: 'How long are Form C100 certificates valid for local East Midlands courts?',
        answer: 'Signed MIAM certificates remain valid for filing for strictly 4 months from the assessment date.',
      },
    ],
  },
];

export const SITE2_ANSWER_HUBS: AnswerHub[] = [
  {
    slug: 'divorce-separation-mediation',
    categoryName: 'Divorce & Separation Timing',
    title: 'Mediation Before, During & After Divorce: Timing & Strategy Q&A',
    metaTitle: 'Mediation Before & During Divorce | Cavendish Q&A',
    metaDescription: '10 answers on mediating before no-fault divorce, during the 20-week waiting period, post-divorce finances, and separating without divorce.',
    blufSummary: 'Under the Divorce, Dissolution and Separation Act 2020, no-fault divorce includes a mandatory 20-week reflection period before a Conditional Order. This window gives couples ideal space to resolve property, pensions, and child arrangements via financial mediation with an independent FMCA mediator before applying for a sealed Consent Order.',
    tableRows: [
      { topic: 'Reflection Period', mediationRule: '20 weeks ideal for Form E disclosure & mediation', statutoryRef: 'DDSA 2020' },
      { topic: 'Conditional Order', mediationRule: 'Earliest point court can seal a Financial Consent Order', statutoryRef: 'MCA 1973 s.24' },
      { topic: 'Final Order Trap', mediationRule: 'Never apply for Final Order before sealing finances', statutoryRef: 'Pension / Inheritance Risk' },
    ],
    relatedToolSlug: 'financial-settlement-calculator',
    relatedToolLabel: 'Financial Settlement Scenario Tool',
    relatedServiceSlug: 'financial-mediation',
    relatedServiceLabel: 'Financial Settlement Mediation',
    relatedBlogSlug: 'financial-disclosure-form-e-mediation-consent-orders',
    relatedBlogLabel: 'Form E & Consent Order Guide',
    faqs: [
      {
        question: 'Should we start mediation before filing for divorce or wait until after?',
        answer: 'Starting mediation before or immediately upon lodging the divorce application lets couples settle immediate mortgage bills and parenting routines early, using the 20-week period productively.',
      },
      {
        question: 'Can we use mediation during the 20-week no-fault divorce reflection wait?',
        answer: 'Yes. Most couples complete open financial disclosure and agree settlement proposals during the 20-week wait so solicitors can submit their Consent Order right after Conditional Order.',
      },
      {
        question: 'Why do solicitors warn against applying for the Final Order before finishing finances?',
        answer: 'Ending the marriage legally via Final Order before sealing a Financial Consent Order can forfeit automatic widowed pension rights or leave financial claims exposed indefinitely.',
      },
      {
        question: 'Can married couples mediate a Deed of Separation without divorcing immediately?',
        answer: 'Yes. Couples choosing not to divorce immediately can agree a formal Separation Agreement in mediation, though courts can still review fairness later if a divorce follows.',
      },
      {
        question: 'What if we divorced years ago without a Financial Consent Order?',
        answer: 'Without a sealed clean break order, financial claims remain technically open. Mediation can still negotiate a clean break Consent Order years after divorce.',
      },
      {
        question: 'Does moving out of the matrimonial home hurt my financial claims?',
        answer: 'No. Moving out temporarily to lower conflict does not waive your ownership share or housing needs in divorce.',
      },
      {
        question: 'How is a 25-year long marriage treated differently from a 2-year short marriage?',
        answer: 'Long marriages generally favour full equal sharing of accrued marital wealth, whereas very short childless marriages sometimes distinguish pre-marital capital.',
      },
      {
        question: 'Can mediation take place before appointing separate divorce solicitors?',
        answer: 'Yes. Attending an individual MIAM and starting disclosure first keeps initial solicitor costs minimal, bringing lawyers in primarily to advise on proposals and draft the Consent Order.',
      },
      {
        question: 'Does no-fault divorce change how assets or blame affect settlements?',
        answer: 'No. Behaviour or reasons for marital breakdown almost never alter financial asset splits under Section 25 of the Matrimonial Causes Act 1973.',
      },
      {
        question: 'What happens if one spouse delays responding to financial mediation invitations?',
        answer: 'Your FMCA mediator can certify Form A (page 4) within days if the other spouse refuses to engage, enabling a court timetable.',
      },
    ],
  },
  {
    slug: 'financial-property-mediation',
    categoryName: 'Financial & Property Division',
    title: 'Dividing Homes, Mortgages, Pensions & Debts in Financial Mediation',
    metaTitle: 'Property, Pensions & Debt Mediation | Cavendish Q&A',
    metaDescription: '10 clear Q&As on dividing the family home, mortgage buyouts, final salary pensions (CEVs), savings, debts, spousal maintenance, and Form E disclosure.',
    blufSummary: 'Financial mediation translates Section 25 of the Matrimonial Causes Act 1973 into structured commercial reality. Both spouses exchange full and frank Form E-style financial disclosure covering property equity, mortgage borrowing limits, pension Cash Equivalent Values (CEVs), investments, and debts before shaping a fair clean break.',
    tableRows: [
      { topic: 'Matrimonial Home', mediationRule: 'Buyout, immediate sale, or deferred Mesher triggers', statutoryRef: 'MCA 1973 s.24-25' },
      { topic: 'Pensions (CEVs)', mediationRule: 'Pension Sharing Orders vs cautious offsetting', statutoryRef: 'Pensions Advisory Group' },
      { topic: 'Disclosure Standard', mediationRule: '12 months statements, valuations, CEVs, debts', statutoryRef: 'Livesey v Jenkins [1985]' },
    ],
    relatedToolSlug: 'home-equity-calculator',
    relatedToolLabel: 'Family Home Equity Calculator',
    relatedServiceSlug: 'financial-mediation',
    relatedServiceLabel: 'Financial Mediation Services',
    relatedBlogSlug: 'final-salary-pension-sharing-divorce-mediation',
    relatedBlogLabel: 'Final Salary Pension Sharing Guide',
    faqs: [
      {
        question: 'How is the family home normally divided in financial mediation?',
        answer: 'Options include selling and splitting net equity to fund two homes, one spouse buying out the other via remortgage, or deferring sale temporarily for children’s schooling.',
      },
      {
        question: 'Can one partner force a mortgage lender to release the leaving spouse?',
        answer: 'No. Commercial lenders must approve solo affordability independently; always obtain a written Decision in Principle from a broker during mediation.',
      },
      {
        question: 'Why are final salary (defined benefit) pension CEVs often misleading?',
        answer: 'A Cash Equivalent Value on NHS, Armed Forces, or Civil Service pensions often understates true retirement income value compared to private DC pots, making PODE actuarial reports vital.',
      },
      {
        question: 'Can one spouse keep the house in exchange for leaving pensions alone?',
        answer: 'Yes, known as pension offsetting, though pound-for-pound trades require care because house equity is immediate tax-free capital while pension income is taxed later.',
      },
      {
        question: 'How are joint credit cards and personal debts split on separation?',
        answer: 'Full disclosure reviews whether debts funded joint family living or sole reckless spending, factoring debt payoffs into final net equity divisions.',
      },
      {
        question: 'Are bank statements and savings really verified in mediation?',
        answer: 'Yes. Both spouses sign an Agreement to Mediate committing to honest exchange of 12 months’ continuous statements for every account.',
      },
      {
        question: 'Can mediation structure ongoing spousal maintenance or a clean break?',
        answer: 'Mediators help test dual-household budgets to choose either an immediate financial Clean Break or a time-limited transitional maintenance term.',
      },
      {
        question: 'Are unmarried cohabiting couples covered by divorce asset-splitting laws?',
        answer: 'No. Unmarried couples divide property under TOLATA 1996 legal and beneficial ownership principles rather than Section 25 MCA equality.',
      },
      {
        question: 'What if we disagree on estate agent property valuations?',
        answer: 'Averaging three local estate agent appraisals or instructing one neutral RICS Red Book surveyor jointly settles buyout figures fairly.',
      },
      {
        question: 'Are business shares included inside marital financial disclosure?',
        answer: 'Yes. Company accounts and liquidity must be disclosed cleanly so fair capital or maintenance adjustments can be structured without forcing business closure.',
      },
    ],
  },
  {
    slug: 'miam-court-requirements',
    categoryName: 'MIAMs & Court Requirements',
    title: 'MIAM Law, Statutory Exemptions & Form C100 / Form A Compliance',
    metaTitle: 'MIAM Law, Exemptions & Form A Rules | Cavendish Q&A',
    metaDescription: '10 statutory answers on Family Procedure Rules 2010 Part 3 (amended 29 April 2024), Form C100 p.9, Form A p.4, 4-month validity, and FPR Part 28.3.',
    blufSummary: 'Under Section 10 of the Children and Families Act 2014 and Family Procedure Rules 2010, Part 3 (as amended 29 April 2024), applicants must usually attend an individual MIAM before issuing Form C100 or Form A unless a valid evidenced statutory exemption applies. Certificates remain valid for strictly 4 months.',
    tableRows: [
      { topic: 'Statutory Duty', mediationRule: 'MIAM mandatory for applicant (mediation voluntary)', statutoryRef: 'CFA 2014 s.10 / FPR Pt 3' },
      { topic: 'Certification Page', mediationRule: 'Form C100 (Page 9) / Form A (Page 4) - 4 months', statutoryRef: 'HMCTS Validation' },
      { topic: 'Adverse Cost Scope', mediationRule: 'Primarily financial remedy proceedings; rare in children', statutoryRef: 'FPR Part 28.3' },
    ],
    relatedToolSlug: 'mediation-cost-calculator',
    relatedToolLabel: 'Mediation vs Court Cost Tool',
    relatedServiceSlug: 'miam-assessment',
    relatedServiceLabel: 'MIAM Statutory Protocol',
    relatedBlogSlug: 'statutory-miam-exemptions-court-scrutiny-rules',
    relatedBlogLabel: 'MIAM Exemptions Court Audit',
    faqs: [
      {
        question: 'What is the legal difference between a mandatory MIAM and mediation?',
        answer: 'Attending an individual MIAM assessment is normally compulsory before lodging Form C100 or Form A (unless exempt), whereas entering joint mediation afterwards remains 100% voluntary.',
      },
      {
        question: 'Which exact pages do FMCA mediators sign on court forms?',
        answer: 'Independent FMCA-accredited mediators complete the mediator certification section on Page 9 of Form C100 (child applications) or Page 4 of Form A (financial remedy applications).',
      },
      {
        question: 'How long is a signed MIAM certificate valid for court filing?',
        answer: 'A signed MIAM court certificate remains legally valid for strictly 4 months from the date of the MIAM assessment meeting.',
      },
      {
        question: 'Can a solicitor sign a MIAM certificate instead of a mediator?',
        answer: 'No. Only an individual mediator holding active Family Mediation Council Accreditation (FMCA) is authorized to sign court MIAM certification sections.',
      },
      {
        question: 'What changed under Family Procedure Rules 2010, Part 3 on 29 April 2024?',
        answer: 'The 29 April 2024 amendments tightened evidentiary scrutiny of claimed MIAM exemptions and strengthened courts’ powers to encourage non-court dispute resolution (NCDR).',
      },
      {
        question: 'Can a judge penalise unreasonable refusal to attend a MIAM with costs?',
        answer: 'Under amended FPR Part 28.3, courts may take into account an unreasonable failure to attend a MIAM or mediate when deciding costs, primarily in financial remedy proceedings; costs orders in children proceedings remain rare.',
      },
      {
        question: 'What qualifies as a valid evidenced MIAM exemption?',
        answer: 'Primary exemptions include verified domestic abuse evidence (police, MARAC, medical, or injunction records), urgent risk of serious harm or child removal, ongoing bankruptcy (for Form A), or prior MIAM attendance within 4 months.',
      },
      {
        question: 'What happens if someone ticks a MIAM exemption box without valid evidence?',
        answer: 'Court staff or the presiding judge may pause (stay) proceedings at the first hearing and direct parties to attend an accredited MIAM first.',
      },
      {
        question: 'Does attending a MIAM mean my spouse can force me into joint meetings?',
        answer: 'No. You attend your MIAM privately alone and are free to confirm that joint mediation is unsuitable or declined.',
      },
      {
        question: 'Can Form A proceedings still settle inside mediation after court filing?',
        answer: 'Yes. Judges actively pause Form A timetables at any stage so spouses can resolve settlements through mediation.',
      },
    ],
  },
  {
    slug: 'mediation-vs-solicitors-courts',
    categoryName: 'Mediation vs Solicitors & Courts',
    title: 'Comparing Mediation, Collaborative Law, Solicitors & Court Proceedings',
    metaTitle: 'Mediation vs Solicitors & Courts | Cavendish Q&A',
    metaDescription: '10 authoritative Q&As comparing family mediation against solicitor-led letters, collaborative law, arbitration, and contested family court hearings.',
    blufSummary: 'Family mediation differs fundamentally from partisan solicitor negotiation and courtroom litigation. In mediation, one neutral FMCA mediator helps both spouses work directly through options in weeks at a fraction of adversarial legal fees. Solicitors remain vital alongside mediation for legal advice and Consent Order drafting.',
    tableRows: [
      { topic: 'Decision Maker', mediationRule: 'Both spouses retain joint control', statutoryRef: 'Mutual Agreement' },
      { topic: 'Typical Timeline', mediationRule: '4 to 8 weeks (vs 12-18+ months court)', statutoryRef: 'HMCTS Benchmarks' },
      { topic: 'Solicitor Role', mediationRule: 'Independent advice + Consent Order drafting', statutoryRef: 'Hybrid Complementary' },
    ],
    relatedToolSlug: 'mediation-cost-calculator',
    relatedToolLabel: 'Compare Costs Calculator',
    relatedServiceSlug: 'all-issues-mediation',
    relatedServiceLabel: 'All-Issues Mediation Pathway',
    relatedBlogSlug: 'one-partner-wants-to-sell-house-other-doesnt',
    relatedBlogLabel: 'Avoiding Forced Court Sale Fights',
    faqs: [
      {
        question: 'How does family mediation differ from solicitor-to-solicitor correspondence?',
        answer: 'Solicitor negotiation charges two separate lawyers hourly rates to exchange formal letters back and forth, often escalating tone and fees, whereas mediation brings both parties into structured problem-solving.',
      },
      {
        question: 'What is the difference between mediation and Collaborative Family Law?',
        answer: 'Collaborative law involves four people meeting together (each spouse plus two specially trained collaborative lawyers) with a disqualification clause if court follows; mediation uses one neutral FMCA mediator at lower cost.',
      },
      {
        question: 'Can I take independent legal advice while actively mediating?',
        answer: 'Yes. Mediators strongly encourage each spouse to consult their own family solicitor between joint sessions to reality-test proposals legally.',
      },
      {
        question: 'When is going to court strictly unavoidable instead of mediating?',
        answer: 'Court intervention is necessary where urgent protective injunctions (Non-Molestation / Occupation Orders) are required, active asset hiding occurs, or one party flatly refuses fair disclosure.',
      },
      {
        question: 'How long are current HMCTS Family Court waiting times?',
        answer: 'Contested private law child arrangements or Form A financial remedy proceedings commonly span 12 to 18 months through First Appointment, FDR, and Final Hearings.',
      },
      {
        question: 'What is Hybrid Mediation when complex business or high-conflict assets exist?',
        answer: 'Hybrid mediation combines confidential shuttle mediation techniques with each spouse’s family solicitor participating directly during sessions for immediate legal sign-off.',
      },
      {
        question: 'How does Private FDR or Family Arbitration compare to mediation?',
        answer: 'If mediation settles 80% of issues and leaves one narrow valuation point, couples can instruct a Family Arbitrator to make a binding ruling on that single issue without waiting a year for court.',
      },
      {
        question: 'Why do judges encourage mediation under amended FPR Part 3?',
        answer: 'Preserving family capital for housing and retirement while reducing courtroom hostility yields far more durable outcomes than judge-imposed rulings.',
      },
      {
        question: 'Will a mediator tell me what a judge would order in my case?',
        answer: 'Mediators share general legal principles neutrally (such as Section 25 criteria) but never offer personalised legal advice or predict guaranteed judicial awards.',
      },
      {
        question: 'Can we switch back from court litigation into mediation mid-case?',
        answer: 'Yes. Judges can adjourn Form C100 or Form A hearings at any stage under FPR Part 3 to allow NCDR mediation.',
      },
    ],
  },
  {
    slug: 'agreements-consent-orders-outcomes',
    categoryName: 'Agreements & Consent Orders',
    title: 'Memoranda of Understanding, Open Financial Summaries & Consent Orders',
    metaTitle: 'MOU, OFS & Consent Orders Q&A | Cavendish Mediation',
    metaDescription: '10 key answers explaining how mediated agreements work, why an MOU is not automatically legally binding, Form D81, and sealing court Consent Orders.',
    blufSummary: 'Mediation outcomes are documented in a confidential Memorandum of Understanding (MOU) and Open Financial Summary (OFS). Critically, neither document is automatically legally enforceable. To become binding, proposals must be reviewed with independent solicitors and submitted by consent to family court via Form D81 or a Section 8 Consent Order.',
    tableRows: [
      { topic: 'MOU & OFS Status', mediationRule: 'Without-prejudice summary (not automatically binding)', statutoryRef: 'Contract / Family Law' },
      { topic: 'Financial Enforceability', mediationRule: 'Solicitor drafts Consent Order + Form D81', statutoryRef: 'MCA 1973 s.33A' },
      { topic: 'Court Hearing Needed?', mediationRule: 'Approved administratively by judge (rarely attend)', statutoryRef: 'HMCTS Paper Approval' },
    ],
    relatedToolSlug: 'financial-settlement-calculator',
    relatedToolLabel: 'Financial Settlement Scenario Tool',
    relatedServiceSlug: 'financial-mediation',
    relatedServiceLabel: 'Clean Break Mediation Process',
    relatedBlogSlug: 'financial-disclosure-form-e-mediation-consent-orders',
    relatedBlogLabel: 'Turning Form E Into a Consent Order',
    faqs: [
      {
        question: 'Is a Memorandum of Understanding (MOU) legally binding as soon as we receive it?',
        answer: 'No. An MOU records without-prejudice proposals agreed in principle. It only becomes legally enforceable once converted into a Consent Order by a solicitor and sealed by a family judge.',
      },
      {
        question: 'What is the difference between an MOU and an Open Financial Summary (OFS)?',
        answer: 'The OFS sets out open factual financial data (assets, debts, pensions, incomes), while the MOU records confidential negotiated settlement proposals.',
      },
      {
        question: 'What is Form D81 and why does the court require it?',
        answer: 'Form D81 is the Statement of Information summarising both spouses’ capital and income before and after the proposed split so a judge verifies overall fairness before sealing the Consent Order.',
      },
      {
        question: 'Do we have to appear before a judge in court to get a Consent Order sealed?',
        answer: 'Normally no. Agreed Consent Orders and Form D81 forms are reviewed administratively by a family judge via the online HMCTS portal without courtroom attendance.',
      },
      {
        question: 'Why does the Consent Order take extra weeks after finishing mediation?',
        answer: 'Court processing times vary regionally after solicitors lodge the signed Consent Order and Conditional Order, typically taking 4 to 8 weeks for judicial sealing.',
      },
      {
        question: 'What if my spouse refuses to sign the Consent Order after agreeing in mediation?',
        answer: 'Because mediation proposals are without-prejudice until sealed, either spouse can withdraw before signing, though clear negotiated logic backed by open OFS data helps solicitors resolve final queries.',
      },
      {
        question: 'What is a Clean Break Consent Order?',
        answer: 'A Clean Break order permanently ends future capital, pension, income, and inheritance claims between divorced spouses, offering lifetime financial certainty.',
      },
      {
        question: 'Can mediated terms be varied years later if circumstances change?',
        answer: 'Capital clean breaks are permanent. Ongoing spousal maintenance or Parenting Plans can be reviewed in fresh mediation if incomes or school circumstances shift significantly.',
      },
      {
        question: 'Do unmarried couples use Form D81 Consent Orders for property splits?',
        answer: 'No. Unmarried couples formalise property transfers via solicitor Deeds of Trust or Separation Deeds alongside TR1 Land Registry conveyancing.',
      },
      {
        question: 'Can a Pension Sharing Order be issued without going to mediation first?',
        answer: 'Court Pension Sharing Orders require a sealed Consent Order annexing a formal Pension Sharing Annex, which mediation prepares for cleanly.',
      },
    ],
  },
  {
    slug: 'complex-family-financial-circumstances',
    categoryName: 'Complex Finances & Estates',
    title: 'Self-Employed Income, Businesses, Trusts & Multi-Property Mediation Q&A',
    metaTitle: 'Complex Divorce Finances & Estates Q&A | Cavendish',
    metaDescription: '10 detailed Q&As covering limited company shares, uneven self-employed income, multiple properties, hidden asset risks, and cross-border considerations.',
    blufSummary: 'Complex separations involving limited companies, seasonal self-employment, buy-to-let portfolios, or suspected non-disclosure demand rigorous financial structure rather than guesswork. Experienced FMCA mediators coordinate Open Financial Summaries alongside independent forensic accountants, PODE pension actuaries, and family solicitors so high-value assets settle discreetly out of court.',
    tableRows: [
      { topic: 'Limited Companies', mediationRule: '2 years accounts + accountant valuation/liquidity check', statutoryRef: 'Form E Corporate Disclosure' },
      { topic: 'Multi-Property Estates', mediationRule: 'RICS appraisals + CGT computation + rental yield', statutoryRef: 'TCGA 1992 / MCA 1973' },
      { topic: 'Hidden Asset Risk', mediationRule: 'Pauses mediation if disclosure credibly compromised', statutoryRef: 'Sharland v Sharland [2015]' },
    ],
    relatedToolSlug: 'preparation-checklist',
    relatedToolLabel: 'Complex Disclosure Checklist',
    relatedServiceSlug: 'financial-mediation',
    relatedServiceLabel: 'South East Financial Mediation',
    relatedBlogSlug: 'property-inherited-by-one-partner-divorce-settlement',
    relatedBlogLabel: 'Inherited & Second Properties Guide',
    faqs: [
      {
        question: 'Can mediation handle spouses who jointly own a limited company?',
        answer: 'Yes. Mediation allows business owners to explore buying out shares, dividend timing, or staged capital extraction rather than risking destructive court-ordered sales.',
      },
      {
        question: 'How is uneven or seasonal self-employed income assessed fairly?',
        answer: 'Disclosures normally inspect 2 to 3 years of SA302 tax calculations and business cashflow statements to establish realistic sustainable average drawings.',
      },
      {
        question: 'What happens if hidden bank accounts or cryptocurrency are suspected?',
        answer: 'Both parties sign full-and-frank disclosure pledges. If material non-disclosure remains unresolved or stonewalled, mediation halts so solicitors can seek judicial court disclosure orders.',
      },
      {
        question: 'How are multiple buy-to-let investment properties split without huge tax bills?',
        answer: 'Because transferring investment properties between divorcing spouses can trigger Capital Gains Tax outside statutory rules, mediation pairs equity review with specialist tax accounting.',
      },
      {
        question: 'Can mediators include specialist PODE pension reports or neutral valuers?',
        answer: 'Yes. Couples regularly agree inside mediation to instruct one Single Joint Expert (accountant, surveyor, or pension actuary) jointly and bring findings back into sessions.',
      },
      {
        question: 'Do adult children in university affect financial settlements?',
        answer: 'Courts focus primarily on minor children under 18, though parents frequently factor university accommodation contributions constructively into mediation budgets.',
      },
      {
        question: 'Can international residency affect whether mediation happens in England and Wales?',
        answer: 'Yes. Jurisdictional rules determine where divorce and financial orders must be issued; always confirm England and Wales habitual residence or domicile with a solicitor first.',
      },
      {
        question: 'How are children with Special Educational Needs (SEN) or disabilities planned for?',
        answer: 'Care, EHCP continuity, specialist equipment budgets, and adapted housing needs receive heightened priority inside both Parenting Plans and Section 25 financial proposals.',
      },
      {
        question: 'Can language interpreters join online or regional mediation sessions?',
        answer: 'Yes. Independent qualified interpreters can be arranged with advance notice so both participants engage equally on complex financial terms.',
      },
      {
        question: 'Which HMCTS family courts serve South East & East Anglia financial filings?',
        answer: 'Verified regional centres include Ipswich (IP1 1EJ), Norwich (NR3 1UR), Chelmsford (CM2 0PP), Southend (SS2 6EU), Colchester (CO2 7EF), Maidstone (ME16 8EQ), Medway (ME4 4AR), Brighton (BN2 0RF), and Worthing (BN11 1JD).',
      },
    ],
  },
];
