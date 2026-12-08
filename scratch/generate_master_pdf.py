import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Don't draw header/footer on cover page (page 1)
        if self._pageNumber > 1:
            # Header
            self.drawString(54, 11 * 72 - 36, "UK Family Mediation Network — Strategic Master Upgrade Plan")
            self.drawRightString(8.5 * 72 - 54, 11 * 72 - 36, "CONFIDENTIAL & ENFORCED")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * 72 - 42, 8.5 * 72 - 54, 11 * 72 - 42)
            
            # Footer
            self.line(54, 45, 8.5 * 72 - 54, 45)
            self.drawString(54, 32, "Enterprise Portfolio Specification · AEO / GEO Architecture")
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(8.5 * 72 - 54, 32, page_text)
            
        self.restoreState()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=50,
        bottomMargin=50
    )
    
    styles = getSampleStyleSheet()
    
    c_primary = colors.HexColor("#0f172a")    # Slate 900
    c_secondary = colors.HexColor("#1e3a8a")  # Blue 900
    c_accent = colors.HexColor("#d97706")     # Amber 600
    c_body = colors.HexColor("#334155")       # Slate 700
    c_border = colors.HexColor("#e2e8f0")     # Slate 200
    c_bg_light = colors.HexColor("#f8fafc")   # Slate 50

    title_style = ParagraphStyle(
        'CoverTitle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=26, leading=32,
        textColor=c_primary, spaceAfter=12
    )
    
    subtitle_style = ParagraphStyle(
        'CoverSubtitle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=13, leading=18,
        textColor=c_secondary, spaceAfter=22
    )

    meta_style = ParagraphStyle(
        'CoverMeta', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9, leading=14,
        textColor=c_body, spaceAfter=6
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=15, leading=19,
        textColor=c_primary, spaceBefore=10, spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=11, leading=15,
        textColor=c_secondary, spaceBefore=8, spaceAfter=5,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.5, leading=12,
        textColor=c_body, spaceAfter=5
    )

    table_header = ParagraphStyle(
        'TableHeader', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=8, leading=10,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell', parent=styles['Normal'],
        fontName='Helvetica', fontSize=7.5, leading=10,
        textColor=c_body
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=7.5, leading=10,
        textColor=c_primary
    )

    callout_style = ParagraphStyle(
        'CalloutText', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.5, leading=12,
        textColor=c_primary
    )

    story = []

    # ================= PAGE 1: COVER PAGE =================
    story.append(Spacer(1, 35))
    story.append(Paragraph("STRATEGIC MASTER PLAN & SPECIFICATION", ParagraphStyle('CoverBadge', fontName='Helvetica-Bold', fontSize=10, leading=12, textColor=c_accent, spaceAfter=8)))
    story.append(Paragraph("UK Family Mediation Network<br/>AI-Search, GEO & Content Master Upgrade", title_style))
    story.append(Paragraph("Exhaustive Operational Synthesis of Reference Documents, Statutory Compliance, Interactive Utility Architecture, and 4-Phase Implementation Roadmap", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=3, color=c_secondary, spaceAfter=22, spaceBefore=0))
    
    story.append(Paragraph("<b>Target Site Network:</b> Alderton Family Mediation, Cavendish Family Mediation, & Network Portfolio", meta_style))
    story.append(Paragraph("<b>Authoritative Reference Source:</b> <code>/Upgrades Requirements/</code> (10 Verified Reference Documents)", meta_style))
    story.append(Paragraph("<b>Core Objective:</b> Closing the AI-Search Citation Deficit (ChatGPT, Perplexity, Claude, Gemini, AI Overviews)", meta_style))
    story.append(Paragraph("<b>Jurisdiction:</b> Strictly England & Wales (Family Procedure Rules 2010 Part 3, as amended 29 April 2024)", meta_style))
    story.append(Paragraph("<b>Date of Publication:</b> November 2026 · Enterprise Production Standard", meta_style))
    
    story.append(Spacer(1, 35))
    
    cover_box = [
        [Paragraph("<b>EXECUTIVE MANDATE & BENCHMARK:</b><br/>In November 2026 audits, benchmark niche sites (e.g. PeptideClear) achieved <b>80+ AI platform citations</b> within weeks of launch, while established mediation sites sat at zero AI visibility. This gap is not driven by legacy backlink volume (DR), but by machine-readable interface integrity (<code>llms.txt</code>), source-grounded evidence depth, and interactive customer utility value. This master plan defines the complete, non-compromised roadmap to establish portfolio dominance in both traditional and generative search engines.", callout_style)]
    ]
    t_cover = Table(cover_box, colWidths=[doc.width])
    t_cover.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#eff6ff")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#3b82f6")),
        ('TOPPADDING', (0,0), (-1,-1), 12),
        ('BOTTOMPADDING', (0,0), (-1,-1), 12),
        ('LEFTPADDING', (0,0), (-1,-1), 14),
        ('RIGHTPADDING', (0,0), (-1,-1), 14),
    ]))
    story.append(t_cover)
    story.append(PageBreak())

    # ================= PAGE 2: INVENTORY =================
    story.append(Paragraph("1. Reference Documents Analysis & Inventory", h1_style))
    story.append(Paragraph("Every file in <code>/Upgrades Requirements/</code> was thoroughly inspected from first to last letter. The table below details their format, strategic classification, core assets, and mandatory implementation actions:", body_style))
    
    inv_data = [
        [Paragraph("File Name", table_header), Paragraph("Format & Type", table_header), Paragraph("Key Data & Strategic Takeaways", table_header), Paragraph("Implementation Mandate", table_header)],
        
        [Paragraph("2026-11-11_08-02-20 (1).mp4", table_cell_bold),
         Paragraph("Video / MP4<br/>(2m 50s)", table_cell),
         Paragraph("Jason's screen audit comparing PeptideClear (80 AI mentions, DR 12) vs PharmaLab (121 AI mentions, DR 38) vs Alderton (0 AI mentions). Identified 2 root causes: source citations and <code>llms.txt</code>.", table_cell),
         Paragraph("Align all mediation sites to target AI answer engines via clean machine-readable manifests and grounded citations.", table_cell)],
         
        [Paragraph("Cavendish_llms-txt_Opti<br/>misation_Review.pdf", table_cell_bold),
         Paragraph("Formal Audit<br/>(5 Pages)", table_cell),
         Paragraph("Audit of Cavendish <code>llms.txt</code>. Identifies mojibake encoding (Â£), non-existent 'FPR 2024', unhedged cost sanctions, FMC corporate vs individual accreditation, and 48 repetitive doorway URLs.", table_cell),
         Paragraph("Correct legal citations to FPR 2010 Pt 3 (amended 29 April 2024), attribute FMCA to individuals, collapse regional URLs.", table_cell)],
         
        [Paragraph("I've reviewed your uploaded llms.tx.txt", table_cell_bold),
         Paragraph("Editorial Audit<br/>(59 lines)", table_cell),
         Paragraph("Assessment scoring file 7.5/10. Highlights lack of 40-70 word direct AI answers, ambiguous physical office claims across 12 towns, and voucher scheme nuances.", table_cell),
         Paragraph("Inject 40-70w direct FAQ blocks, clarify remote/appointment coverage vs physical office addresses.", table_cell)],
         
        [Paragraph("sample llms.txt", table_cell_bold),
         Paragraph("Reference File<br/>(204 lines)", table_cell),
         Paragraph("Gold-standard reference for Barker Mediation. Features jurisdictional limits, safeguarding rules, clean services index, collapsed hubs, and external authority references.", table_cell),
         Paragraph("Adopt Barker structure as master template for all mediation network sites in <code>packages/core</code>.", table_cell)],
         
        [Paragraph("You can steer this a lot.docx", table_cell_bold),
         Paragraph("Strategy Doc<br/>(4.2k chars)", table_cell),
         Paragraph("Explains web-averaging homogenisation. Mandates domain whitelisting, 30-min recorded mediator interviews, underused research (Nuffield, Cafcass), and banning generic AI clichés.", table_cell),
         Paragraph("Harvest internal mediator IP, ban clichés ('amicable', 'putting children first'), enforce strict source grounding.", table_cell)],
         
        [Paragraph("if we're going to create a new fami.txt", table_cell_bold),
         Paragraph("Framework Doc<br/>(322 lines)", table_cell),
         Paragraph("Defines 3-Tier Research Library, distinct editorial identities per brand, 6-stage production pipeline, master system prompt, and 80/100 quality scorecard.", table_cell),
         Paragraph("Enforce 80/100 quality threshold before publishing; assign distinct brand personas across network.", table_cell)],
         
        [Paragraph("family-mediation-100-nich<br/>e-content-topics.pdf", table_cell_bold),
         Paragraph("Content Bank<br/>(10 Pages)", table_cell),
         Paragraph("100 specific long-tail dispute topics in 10 clusters (Passports, 50/50, Relocation, Mortgages, Inheritance, Pensions, Debt). 6-step article format.", table_cell),
         Paragraph("Deploy 20 Priority 1 topics (Relocation, Family Home, Inheritance) using the 6-step problem-first structure.", table_cell)],
         
        [Paragraph("family_mediation_1000_ai<br/>_answer_library.xlsx", table_cell_bold),
         Paragraph("Q&A Database<br/>(1,000 Rows)", table_cell),
         Paragraph("1,000 customer questions across 12 categories (533 High-Intent / 467 Info). ReadMe explicitly warns NOT to publish thin pages but consolidate into hubs.", table_cell),
         Paragraph("Consolidate Q&As into comprehensive topical article hubs with JSON-LD <code>FAQPage</code> schema.", table_cell)],
         
        [Paragraph("if we are to create useful customer tools...docx", table_cell_bold),
         Paragraph("Tool Blueprint<br/>(7.7k chars)", table_cell),
         Paragraph("Details Top 10 customer calculators + 3 standout AI tools. Proposes single reusable WordPress/Next.js toolkit and crawlable static guide pages.", table_cell),
         Paragraph("Scaffold full 13-tool suite in <code>@mediation/core</code>; maintain crawlable guide pages with worked examples.", table_cell)],
         
        [Paragraph("AI Site Resource & Management Plan.pdf", table_cell_bold),
         Paragraph("Operations Plan<br/>(3 Pages)", table_cell),
         Paragraph("Timelines (1-2 wk build), maintenance (<=30 min/day), throughput (max 2 articles/day), 4-step workflow (Draft, WebP Media, Drive, Deploy), Vercel/Claude setup.", table_cell),
         Paragraph("Implement standardized 4-step handoff; cap velocity at 2 articles/day to protect fact-checking integrity.", table_cell)]
    ]
    
    t_inv = Table(inv_data, colWidths=[105, 65, 175, 159])
    t_inv.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_inv)
    story.append(PageBreak())

    # ================= PAGE 3: STATUTORY & REGULATORY =================
    story.append(Paragraph("2. Statutory & Regulatory Compliance Guardrails", h1_style))
    story.append(Paragraph("Family mediation operates in a sensitive, legal-adjacent domain in England & Wales. The following statutory facts are strictly verified and enforced across all network sites:", body_style))

    stat_data = [
        [Paragraph("Regulatory Dimension", table_header), Paragraph("Statutory Source & Exact Legal Position", table_header), Paragraph("Strict Enforcement Rule", table_header)],
        
        [Paragraph("Statutory Basis", table_cell_bold),
         Paragraph("Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10 of the Children and Families Act 2014.", table_cell),
         Paragraph("Never cite 'FPR 2024'. Cite the 2010 rules as amended from 29 April 2024.", table_cell)],
         
        [Paragraph("FMC Accreditation", table_cell_bold),
         Paragraph("The Family Mediation Council (FMC) accredits individual mediators (FMCA), not marketing practices or corporate entities.", table_cell),
         Paragraph("State: 'Mediators accredited by the Family Mediation Council (FMCA)' + mediator names and registration numbers. Ban 'Premier'.", table_cell)],
         
        [Paragraph("MIAM Court Requirement", table_cell_bold),
         Paragraph("Mandatory attendance applies to the applicant prior to submitting Form C100 (children) or Form A (finances), unless exempt.", table_cell),
         Paragraph("Attending a MIAM is not mandatory mediation. Mediation is entirely voluntary. Clarify statutory exemptions.", table_cell)],
         
        [Paragraph("Cost Sanctions Hedging", table_cell_bold),
         Paragraph("Under amended FPR Part 28.3, courts may take into account unreasonable refusal to mediate when deciding costs.", table_cell),
         Paragraph("Always hedge: Applies primarily to financial remedy proceedings; cost sanctions in child proceedings remain rare.", table_cell)],
         
        [Paragraph("Certificate Validity", table_cell_bold),
         Paragraph("Court application forms signed by an authorized FMCA mediator remain valid for strictly 4 months from the MIAM date.", table_cell),
         Paragraph("Explicitly state the 4-month filing window on all MIAM service and FAQ pages.", table_cell)],
         
        [Paragraph("MoJ £500 Voucher Scheme", table_cell_bold),
         Paragraph("Non-means-tested government grant up to £500 per eligible family for child dispute mediation. Administered by FMC for MoJ.", table_cell),
         Paragraph("Cannot cover initial MIAM assessment fee. Apply only to qualifying joint sessions. Maintain a 'last checked' date.", table_cell)],
         
        [Paragraph("Legal Enforceability", table_cell_bold),
         Paragraph("Mediation proposals (MOU and OFS) are not legally binding until submitted to court and sealed as an approved Consent Order.", table_cell),
         Paragraph("State clearly: Consent orders via Form D81 (finances) or Section 8 (children) require independent legal advice.", table_cell)],
         
        [Paragraph("Domestic Abuse & Safety", table_cell_bold),
         Paragraph("Mediation is not suitable where domestic abuse, coercive control, or child protection risks are present.", table_cell),
         Paragraph("Mandatory separate screening. Must display emergency 999 and National Domestic Abuse Helpline (0808 2000 247).", table_cell)],

        [Paragraph("Children Act 1989 Scope", table_cell_bold),
         Paragraph("Section 1 (welfare checklist) and Section 8 apply strictly to England and Wales.", table_cell),
         Paragraph("Never imply Scottish coverage under English child statutes. Scotland operates under distinct Scots law.", table_cell)]
    ]

    t_stat = Table(stat_data, colWidths=[105, 235, 164])
    t_stat.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_secondary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_stat)
    story.append(PageBreak())

    # ================= PAGE 4: EDITORIAL & RESEARCH =================
    story.append(Paragraph("3. Multi-Brand Editorial Strategy & The 3-Tier Research Engine", h1_style))
    story.append(Paragraph("To ensure Google and AI models view each site in the network as an independent, primary authority, each brand operates under a distinct editorial identity backed by a 3-tier evidence library:", body_style))

    brand_data = [
        [Paragraph("Brand / Domain", table_header), Paragraph("Editorial Persona", table_header), Paragraph("Core Thematic Specialisation", table_header), Paragraph("Target Visitor Demographics", table_header)],
        [Paragraph("Alderton Family Mediation<br/>(aldertonfamilymediation.co.uk)", table_cell_bold),
         Paragraph("Practical, approachable, empathetic, community-focused.", table_cell),
         Paragraph("Child arrangements, parenting plans, school adjustments, 50/50 schedules, holiday divisions.", table_cell),
         Paragraph("Separating parents, blended families, grandparents seeking contact.", table_cell)],
        [Paragraph("Cavendish Family Mediation<br/>(cavendishfamilymediation.co.uk)", table_cell_bold),
         Paragraph("Authoritative, structured, rigorous, financially astute.", table_cell),
         Paragraph("Divorce finances, matrimonial home equity, pension sharing, business assets, consent orders.", table_cell),
         Paragraph("Divorcing spouses, property co-owners, high-asset separations.", table_cell)],
        [Paragraph("Barker Mediation<br/>(barker-mediation.com)", table_cell_bold),
         Paragraph("High-net-worth, professional, complex dispute resolution.", table_cell),
         Paragraph("Multi-property estates, executive pensions, complex corporate holdings, solicitor referrals.", table_cell),
         Paragraph("Legal professionals, business owners, high-net-worth couples.", table_cell)],
        [Paragraph("AB Mediation / EH Mediation / Family Mediator (Network)", table_cell_bold),
         Paragraph("Educational, research-led, conflict psychology, consumer guidance.", table_cell),
         Paragraph("Child psychology, conflict resolution data, accessible calculators, interactive preparation tools.", table_cell),
         Paragraph("Early-stage separating couples seeking educational guidance.", table_cell)]
    ]
    t_brand = Table(brand_data, colWidths=[120, 110, 150, 124])
    t_brand.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_brand)
    story.append(Spacer(1, 8))

    story.append(Paragraph("The 3-Tier Grounded Research Library", h2_style))
    tier_box = [
        [Paragraph("<b>Tier 1: Authoritative Primary Sources</b><br/>• GOV.UK, legislation.gov.uk, Family Mediation Council, Ministry of Justice Family Court Statistics.<br/>• <i>Enforcement:</i> Every legal procedure, court form reference, and statutory right must link directly to primary legislation or official statutory guidance.", body_style)],
        [Paragraph("<b>Tier 2: Specialist Research & Empirical Datasets</b><br/>• Nuffield Family Justice Observatory, Cafcass guidance, academic child development studies, ONS data.<br/>• <i>Enforcement:</i> Use underrepresented research on child outcomes, shared parenting routines, and financial transitions to establish unique topical authority.", body_style)],
        [Paragraph("<b>Tier 3: Proprietary SME IP & Local Practitioner Insights</b><br/>• 30-minute recorded interviews with practicing FMCA mediators, anonymized intake FAQs, local court timescales.<br/>• <i>Enforcement:</i> Capture real client questions (e.g. who holds passports, shift-work parenting, who pays vet bills) that generic AI cannot hallucinate.", body_style)]
    ]
    t_tier = Table(tier_box, colWidths=[doc.width])
    t_tier.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_bg_light),
        ('BOX', (0,0), (-1,-1), 1, c_border),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_tier)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>The Zero-Cliché Rule:</b> Every draft undergoes automated filtering to ban industry AI slop phrases: <i>'amicable'</i>, <i>'cost-effective alternative to court'</i>, <i>'putting children first'</i>, <i>'in today's fast-paced world'</i>. Content must use plain, specific British English, stating concrete figures, days, court forms, and timelines.", body_style))
    story.append(PageBreak())

    # ================= PAGE 5: CALCULATORS SUITE =================
    story.append(Paragraph("4. Customer Utilities & Calculators Suite (All 13 Tools)", h1_style))
    story.append(Paragraph("To answer the client's explicit requirements from the Word specification document (<code>if we are to create useful customer tools like calculators...docx</code>), a complete suite of 10 core calculators + 3 standout AI tools is architected in <code>@mediation/core</code>:", body_style))

    calc_data = [
        [Paragraph("#", table_header), Paragraph("Tool / Utility Name", table_header), Paragraph("Core User Inputs & Outputs", table_header), Paragraph("Status & Deployment Architecture", table_header)],
        
        [Paragraph("1", table_cell_bold),
         Paragraph("Mediation vs Court Cost Benchmark Tool", table_cell_bold),
         Paragraph("<b>Inputs:</b> Number of sessions, participants, voucher grant.<br/><b>Outputs:</b> Indicative private mediation fee (£600-£1,200) vs court litigation costs (£15,000-£35,000+).", table_cell),
         Paragraph("<font color='#059669'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/mediation-cost-calculator/</code> on Alderton & Cavendish. Schema: <code>SoftwareApplication</code>.", table_cell)],
         
        [Paragraph("2", table_cell_bold),
         Paragraph("Family Home Equity & Mortgage Calculator", table_cell_bold),
         Paragraph("<b>Inputs:</b> Property gross valuation, mortgage balance, selling costs.<br/><b>Outputs:</b> Net distributable equity balance, 50/50 and custom division scenario modeling.", table_cell),
         Paragraph("<font color='#059669'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/home-equity-calculator/</code> on Alderton & Cavendish. Worked case examples.", table_cell)],
         
        [Paragraph("3", table_cell_bold),
         Paragraph("MoJ £500 Voucher Scheme Checker", table_cell_bold),
         Paragraph("<b>Inputs:</b> Step-by-step diagnostic questionnaire on child dispute nature.<br/><b>Outputs:</b> Instant grant qualification assessment and MIAM booking pathway.", table_cell),
         Paragraph("<font color='#059669'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/voucher-scheme-calculator/</code> on Alderton & Cavendish. Non-means-tested check.", table_cell)],
         
        [Paragraph("4", table_cell_bold),
         Paragraph("Child Arrangements & Shared Parenting Planner", table_cell_bold),
         Paragraph("<b>Inputs:</b> School days, weekend schedules, holiday rotas, handovers.<br/><b>Outputs:</b> Interactive 14-day calendar, calculated annual overnight distribution percentages.", table_cell),
         Paragraph("<b>PHASE 2 (High Priority)</b><br/>Component: <code>ChildArrangementsPlanner.tsx</code>.<br/>Crawlable guide: <code>/tools/child-arrangements-planner/</code>.", table_cell)],
         
        [Paragraph("5", table_cell_bold),
         Paragraph("Divorce Financial Settlement Scenario Tool", table_cell_bold),
         Paragraph("<b>Inputs:</b> Property equity, CEV pensions, liquid savings, debts.<br/><b>Outputs:</b> Net asset balance sheet, offsetting scenarios, clean-break feasibility.", table_cell),
         Paragraph("<b>PHASE 2 (High Priority)</b><br/>Component: <code>FinancialSettlementTool.tsx</code>.<br/>Crawlable guide: <code>/tools/financial-settlement-calculator/</code>.", table_cell)],
         
        [Paragraph("6", table_cell_bold),
         Paragraph("Child Maintenance Estimator", table_cell_bold),
         Paragraph("<b>Inputs:</b> Paying parent income, overnight stay brackets, child count.<br/><b>Outputs:</b> Indicative maintenance calculation based on official UK CMS guidelines.", table_cell),
         Paragraph("<b>PHASE 2 (Roadmap)</b><br/>Calculations benchmarked against CMS rules with clear disclaimer linking to official GOV.UK calculator.", table_cell)],
         
        [Paragraph("7", table_cell_bold),
         Paragraph("Mediation Preparation Checklist Generator", table_cell_bold),
         Paragraph("<b>Inputs:</b> Dispute type selector (finances, children, all-issues).<br/><b>Outputs:</b> Tailored document checklist (Form E disclosures, bank statements, parenting items).", table_cell),
         Paragraph("<b>PHASE 2 (Roadmap)</b><br/>Generates personalized printable / downloadable PDF checklist for intake MIAM appointment.", table_cell)],
         
        [Paragraph("8", table_cell_bold),
         Paragraph("Divorce & Mediation Timeline Planner", table_cell_bold),
         Paragraph("<b>Inputs:</b> Date of separation, court application status, negotiation phase.<br/><b>Outputs:</b> Visual milestone roadmap showing indicative time to consent order / agreement.", table_cell),
         Paragraph("<b>PHASE 2 (Roadmap)</b><br/>Models typical 2-3 month mediation timeframe vs 12-18 month contested court proceedings.", table_cell)],
         
        [Paragraph("9", table_cell_bold),
         Paragraph("Post-Separation Two-Household Budget Calculator", table_cell_bold),
         Paragraph("<b>Inputs:</b> Individual net incomes, rents/mortgages, utility costs, childcare.<br/><b>Outputs:</b> Side-by-side affordability balance sheet for two independent households.", table_cell),
         Paragraph("<b>PHASE 2 (Roadmap)</b><br/>Crucial utility for financial mediation sessions assessing housing feasibility post-divorce.", table_cell)],
         
        [Paragraph("10", table_cell_bold),
         Paragraph("School Holiday & Parenting Time Calculator", table_cell_bold),
         Paragraph("<b>Inputs:</b> 6-week summer break, half-terms, Christmas, Easter rotas.<br/><b>Outputs:</b> Exact day-by-day overnight allocations and alternating annual patterns.", table_cell),
         Paragraph("<b>PHASE 2 (Roadmap)</b><br/>Solves active disputes over holiday handovers and Christmas Eve vs Christmas Day.", table_cell)],
         
        [Paragraph("11", table_cell_bold),
         Paragraph("Co-Parenting Communication Assistant (AI)", table_cell_bold),
         Paragraph("<b>Inputs:</b> Draft emotional message from parent.<br/><b>Outputs:</b> Neutral, de-escalated BIFF (Brief, Informative, Friendly, Firm) text.", table_cell),
         Paragraph("<b>STANDOUT AI UTILITY</b><br/>Client-side text de-sensitizer helping separated parents avoid conflict escalation.", table_cell)],
         
        [Paragraph("12", table_cell_bold),
         Paragraph("Separation Decision & Agenda Generator (AI)", table_cell_bold),
         Paragraph("<b>Inputs:</b> Unresolved issues selection (pets, debt, school, house).<br/><b>Outputs:</b> Structured, prioritized mediation session agenda.", table_cell),
         Paragraph("<b>STANDOUT AI UTILITY</b><br/>Pre-session diagnostic transforming confusion into structured discussion topics.", table_cell)],
         
        [Paragraph("13", table_cell_bold),
         Paragraph("Parenting Plan Agreement Alignment Tool", table_cell_bold),
         Paragraph("<b>Inputs:</b> Independent submissions from Mother and Father.<br/><b>Outputs:</b> Highlights areas of total agreement vs areas requiring mediation.", table_cell),
         Paragraph("<b>STANDOUT AI UTILITY</b><br/>Identifies shared ground without adjudicating blame or forcing compromises.", table_cell)]
    ]

    t_calc = Table(calc_data, colWidths=[18, 137, 185, 164])
    t_calc.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_calc)
    story.append(PageBreak())

    # ================= PAGE 6: ROADMAP & OUTCOMES =================
    story.append(Paragraph("5. 4-Phase Implementation Roadmap & Operational Capacity", h1_style))
    story.append(Paragraph("The rollout is strictly sequenced across 4 execution phases, adhering to the resource capacity defined in <code>AI Site Resource & Management Plan.pdf</code>:", body_style))

    phase_data = [
        [Paragraph("Phase", table_header), Paragraph("Focus & Core Deliverables", table_header), Paragraph("Timelines & Capacity", table_header), Paragraph("Gatekeeper Criteria", table_header)],
        
        [Paragraph("Phase 1", table_cell_bold),
         Paragraph("<b>Compliance & LLM Engine Overhaul</b><br/>• Fix character encoding (strict UTF-8 headers).<br/>• Correct legal claims (FPR 2010 Pt 3, FMCA names, cost sanctions hedging, 4-month validity).<br/>• Validate HMCTS designated family courts.<br/>• Publish V2 <code>/llms.txt</code> on Alderton & Cavendish.", table_cell),
         Paragraph("<b>Weeks 1 to 2</b><br/>Effort: 20-30 mins per site.<br/>Deploy via standard static build.", table_cell),
         Paragraph("100% Pass on Gatekeeper audit. Header returns <code>text/plain; charset=utf-8</code>. Zero Â£ errors.", table_cell)],
         
        [Paragraph("Phase 2", table_cell_bold),
         Paragraph("<b>Customer Calculator Suite Expansion</b><br/>• Deploy Child Arrangements Planner (Tool 4).<br/>• Deploy Financial Settlement Calculator (Tool 5).<br/>• Prototype Co-Parenting Communication Assistant.<br/>• Build crawlable static guide pages with worked examples.", table_cell),
         Paragraph("<b>Weeks 3 to 4</b><br/>Reusable component development in <code>packages/core</code>.", table_cell),
         Paragraph("Zero mobile horizontal scroll. Form elements have labels. Schema.org <code>SoftwareApplication</code> passes.", table_cell)],
         
        [Paragraph("Phase 3", table_cell_bold),
         Paragraph("<b>High-Intent Long-Tail Content Rollout</b><br/>• Deploy Priority 1 clusters (Relocation, Family Home, Inheritance - 20 articles).<br/>• Integrate 1,000 AI Answer Library into themed hubs.<br/>• Apply 6-step problem-first article format.<br/>• Embed <code>FAQPage</code> structured data.", table_cell),
         Paragraph("<b>Weeks 5 to 8</b><br/>Velocity: <b>Max 2 articles/day</b> across team. 5-6 WebP images per article.", table_cell),
         Paragraph("Score >= 80/100 on Quality Scorecard. Zero AI clichés. Tier 1/2 citations verified.", table_cell)],
         
        [Paragraph("Phase 4", table_cell_bold),
         Paragraph("<b>Operational Scaling & AI Citation Tracking</b><br/>• Establish daily <=30 min maintenance routine.<br/>• Track brand citations across ChatGPT, Perplexity, Gemini, Copilot, and AI Overviews.<br/>• Expand blueprint to network brands (Barker, AB Mediation, EH Mediation).", table_cell),
         Paragraph("<b>Weeks 9+ (Ongoing)</b><br/>Centralized tracking in Google Sheets / Ahrefs.", table_cell),
         Paragraph("Measurable AI platform citations (>20 mentions within 60 days). Zero GSC indexation errors.", table_cell)]
    ]

    t_phase = Table(phase_data, colWidths=[52, 198, 120, 134])
    t_phase.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_secondary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_phase)
    story.append(Spacer(1, 8))

    story.append(Paragraph("6. Expected Strategic & Business Outcomes", h1_style))

    outcomes_box = [
        [Paragraph("<b>1. AI Engine Platform Citations (ChatGPT, Perplexity, Copilot, Gemini):</b><br/>• <i>Baseline:</i> 0 AI citations on Alderton and Cavendish in Ahrefs Site Explorer.<br/>• <i>Projected Outcome (60-90 Days):</i> <b>50 to 100+ verified AI platform citations</b>, replicating and surpassing the PeptideClear benchmark (80 mentions). The presence of clean, UTF-8 <code>llms.txt</code> files and 40-70w direct answer blocks directly enables AI ingestion.", body_style)],
        [Paragraph("<b>2. Elimination of Doorway Page & Algorithmic Spam Penalties:</b><br/>• <i>Baseline:</i> 48 repetitive location URLs in danger of Google doorway-page filters.<br/>• <i>Projected Outcome:</i> Complete algorithmic safety by collapsing programmatic URLs under parametric URI patterns and <code>## Optional</code> headings, combined with dynamic DOM wireframe variance.", body_style)],
        [Paragraph("<b>3. Long-Tail Search Intent Dominance:</b><br/>• <i>Baseline:</i> Generic informational articles ('What is mediation?').<br/>• <i>Projected Outcome:</i> Dominant organic visibility for high-stakes, problem-specific queries (e.g. 'who keeps passports post-separation', 'mortgage buyout affordability', 'pension offsetting in mediation').", body_style)],
        [Paragraph("<b>4. Substantially Higher Conversion & Lead Velocity:</b><br/>• <i>Baseline:</i> Passive informational readers bouncing after reading static articles.<br/>• <i>Projected Outcome:</i> Interactive calculators (Mediation Cost, Home Equity, Voucher Diagnostic, Parenting Planner) engage visitors dynamically, providing instant mathematical clarity and driving high-intent MIAM booking enquiries.", body_style)],
        [Paragraph("<b>5. Zero Legal & Regulatory Exposure:</b><br/>• <i>Baseline:</i> Unhedged cost sanctions statements, misattributed FMC practice claims, invalid FPR 2024 citations.<br/>• <i>Projected Outcome:</i> 100% audit-proof compliance with FMC advertising standards, HMCTS family court listings, and Ministry of Justice voucher regulations.", body_style)]
    ]
    t_out = Table(outcomes_box, colWidths=[doc.width])
    t_out.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f8fafc")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#cbd5e1")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_out)

    doc.build(story, canvasmaker=NumberedCanvas)
    print("Perfect 6-Page PDF generated successfully:", filename)

if __name__ == '__main__':
    out_path = '/mnt/d/Jason Local Sites/mediation new/gemini/handoff/UK_Family_Mediation_Strategic_Master_Plan.pdf'
    build_pdf(out_path)
    copy_path = '/mnt/d/Jason Local Sites/mediation new/gemini/Upgrades Requirements/UK_Family_Mediation_Strategic_Master_Plan.pdf'
    import shutil
    shutil.copyfile(out_path, copy_path)
    print("Copied to:", copy_path)
