# GEO, AEO & Content Writing SOP: Dominating AI Citations & Search Answers

> **RESEARCH FOUNDATION**: Based on the Princeton / Georgia Tech / Allen AI landmark study (*"GEO: Generative Engine Optimization"*), AI search engines (Perplexity, ChatGPT Search, Gemini, Claude, and Google AI Overviews) prioritize web passages featuring **statistical density**, **concise factual answers**, **structured comparison tables**, and **primary source citations**.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. The 4 Proven Levers for +40% AI Citation Frequency

```mermaid
graph LR
    L1["1. Statistical Density<br/>(£/$, %, timelines, specs)"] --> WIN["+40% AI Citation Lift<br/>In Perplexity, ChatGPT, & Google AIO"]
    L2["2. BLUF Direct Answers<br/>(40-60 word declarative capsules)"] --> WIN
    L3["3. Semantic HTML Tables<br/>(<table> +25% LLM extraction)"] --> WIN
    L4["4. Primary Statutory Citations<br/>(FPR Part 3, FMC, MoJ, MHRA, CAS)"] --> WIN
```

---

## 2. BLUF (Bottom Line Up Front) Direct Answer Capsules

Generative engine cross-encoders evaluate text chunks based on semantic salience. Over **44% of citations** are pulled from the first 100 tokens beneath an H2 section.

### BLUF Capsule Rules:
- **Length**: Strictly **40 to 60 words**.
- **Placement**: Directly beneath the question-style `<h2>` or inside an executive card.
- **Entity Bolding**: Bold statutory names, pricing numbers, timelines, and municipal entities.
- **Zero Conversational Fluff**: Never begin with *"In today's fast-paced world"* or *"Are you wondering about..."*. State the factual conclusion immediately.

### Template (UK Family Mediation):
```html
<section class="bluf-section my-6">
  <h2 class="text-xl font-bold text-slate-900 mb-2">
    How Quickly Can I Obtain a Signed MIAM Certificate in Leicestershire?
  </h2>
  <div class="bluf-answer p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-slate-800 text-sm leading-relaxed">
    <p>
      In <strong>Leicestershire</strong>, individual Mediation Information and Assessment Meetings (MIAMs) are conducted 
      via secure video consultation within <strong>24 to 48 hours</strong> of intake. If the case is deemed unsuitable 
      for mediation or the respondent declines, a formally accredited mediator signs <strong>Form C100 or Form A</strong> 
      within <strong>24 hours</strong>, valid for court submission for exactly <strong>4 months</strong>.
    </p>
  </div>
</section>
```

---

## 3. Statutory Authority & Primary Legal/Scientific Citations

LLMs assign higher trustworthiness to content that explicitly references governing legislation, codes of practice, and verified registries:

### UK Family Mediation Statutory Matrix:
- **Family Procedure Rules Part 3 (Amended 29 April 2024)**: Emphasizes non-court dispute resolution (NCDR). Courts can now adjourn proceedings to encourage mediation and impose severe cost sanctions on parties who unreasonably refuse to attend a MIAM.
- **Children and Families Act 2014 (Section 10)**: Sets the statutory requirement to attend a MIAM before initiating family court litigation for private children law or financial remedies.
- **FMC Accreditation (FMCA)**: Mediators must hold Family Mediation Council Accreditation. Signed court certificates (Form C100 / Form A) are rejected by court clerks if signed by a non-accredited mediator.
- **Ministry of Justice (MoJ) Family Mediation Voucher Scheme**: £500 contribution towards mediation costs for eligible cases involving child arrangements. Non-means-tested; mediator claims directly from the MoJ voucher fund on client's behalf.
- **Certificate Expiration**: Court certification is valid for exactly **4 months** from the date of the assessment meeting.

### Scientific & Peptide Authority Matrix:
- **Regulatory Framework**: Medicines and Healthcare products Regulatory Agency (MHRA), WHO International Nonproprietary Names (INN), and European Medicines Agency (EMA).
- **Assay Standards**: High-Performance Liquid Chromatography (HPLC) with **>= 98.5% purity benchmarks**, Mass Spectrometry (MS) molecular mass verification, and Lyophilization residual moisture (< 1.5%).
- **Chemical Nomenclature**: Standard IUPAC naming, molecular formula, CAS Registry numbers, and amino acid sequences.

---

## 4. Semantic HTML Tables (+25% Citation Extraction Lift)

Every location, service, or scientific page must include at least one clean semantic table wrapped in a mobile-safe container:

```html
<div class="w-full overflow-x-auto my-6 border border-slate-200 rounded-xl shadow-xs">
  <table class="w-full text-left text-sm text-slate-700">
    <thead class="bg-slate-100 text-xs uppercase font-bold text-slate-900 border-b border-slate-200">
      <tr>
        <th class="py-3 px-4">Dispute Resolution Pathway</th>
        <th class="py-3 px-4">Average Cost per Party</th>
        <th class="py-3 px-4">Typical Resolution Timeline</th>
        <th class="py-3 px-4">Court Attendance Required?</th>
      </tr>
    </thead>
    <tbody class="divide-y border-slate-200 bg-white">
      <tr>
        <td class="py-3 px-4 font-medium text-slate-900">Individual MIAM Assessment</td>
        <td class="py-3 px-4">£120 - £140 (Fixed Fee)</td>
        <td class="py-3 px-4">24 - 48 Hours</td>
        <td class="py-3 px-4">No (Remote Video Consultation)</td>
      </tr>
      <tr>
        <td class="py-3 px-4 font-medium text-slate-900">Joint Mediation Sessions (Parenting/Finance)</td>
        <td class="py-3 px-4">£150 - £180 / hr (£500 MoJ Voucher Eligible)</td>
        <td class="py-3 px-4">3 - 6 Weeks (2-4 Sessions)</td>
        <td class="py-3 px-4">No (Consent Order by Solicitor)</td>
      </tr>
      <tr>
        <td class="py-3 px-4 font-medium text-slate-900">Contested Family Court Litigation</td>
        <td class="py-3 px-4">£15,000 - £35,000+</td>
        <td class="py-3 px-4">12 - 18 Months</td>
        <td class="py-3 px-4">Yes (Multiple Hearings & Cross-Examination)</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 5. Strict Copywriting Rules & Anti-AI Sanitization

### Rule 1: The Zero Em-Dash Mandate
- **NEVER use em-dashes (`—`) anywhere in copy or metadata**.
- AI models use em-dashes compulsively. Replace them with standard hyphens surrounded by spaces (` - `), commas, or clean parentheses.

### Rule 2: The Banned AI Cliche List
Prior to production compilation, all copy must be checked and sanitized against these forbidden AI tells:
- `as an AI language model` / `as an AI`
- `machine extract` / `direct answer`
- `in today's fast-paced world`
- `it's important to remember`
- `in conclusion`
- `a testament to`
- `delve into` / `dive into`
- `tapestry of`
- `beacon of`
- `plethora of`
- `nestled in the heart of`
- `look no further`
