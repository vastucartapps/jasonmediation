import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class ClientNumberedCanvas(canvas.Canvas):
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
            self.drawString(54, 11 * 72 - 32, "UK Family Mediation Network — Strategic Master Plan")
            self.drawRightString(8.5 * 72 - 54, 11 * 72 - 32, "CLIENT EXECUTIVE EDITION")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * 72 - 38, 8.5 * 72 - 54, 11 * 72 - 38)
            
            # Footer
            self.line(54, 38, 8.5 * 72 - 54, 38)
            self.drawString(54, 26, "UK Family Mediation Portfolio · AEO / GEO Architecture & Operations")
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(8.5 * 72 - 54, 26, page_text)
            
        self.restoreState()

def build_client_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=42,
        bottomMargin=42
    )
    
    styles = getSampleStyleSheet()
    
    # Executive Palette
    c_primary = colors.HexColor("#0f172a")    # Slate 900
    c_secondary = colors.HexColor("#1e3a8a")  # Blue 900
    c_accent = colors.HexColor("#b45309")     # Amber 700
    c_body = colors.HexColor("#334155")       # Slate 700
    c_border = colors.HexColor("#e2e8f0")     # Slate 200
    c_bg_light = colors.HexColor("#f8fafc")   # Slate 50
    c_success = colors.HexColor("#047857")    # Emerald 700

    title_style = ParagraphStyle(
        'CoverTitle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=25, leading=31,
        textColor=c_primary, spaceAfter=12
    )
    
    subtitle_style = ParagraphStyle(
        'CoverSubtitle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=12, leading=17,
        textColor=c_secondary, spaceAfter=22
    )

    meta_style = ParagraphStyle(
        'CoverMeta', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9, leading=14,
        textColor=c_body, spaceAfter=6
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=14.5, leading=18.5,
        textColor=c_primary, spaceBefore=8, spaceAfter=5,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=10.5, leading=14,
        textColor=c_secondary, spaceBefore=7, spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.2, leading=11.8,
        textColor=c_body, spaceAfter=4
    )

    table_header = ParagraphStyle(
        'TableHeader', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=7.8, leading=9.8,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell', parent=styles['Normal'],
        fontName='Helvetica', fontSize=7.2, leading=9.6,
        textColor=c_body
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=7.2, leading=9.6,
        textColor=c_primary
    )

    callout_style = ParagraphStyle(
        'CalloutText', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.5, leading=12.5,
        textColor=c_primary
    )

    story = []

    # ================= PAGE 1: COVER PAGE =================
    story.append(Spacer(1, 35))
    story.append(Paragraph("STRATEGIC MASTER PLAN · CLIENT EXECUTIVE EDITION", ParagraphStyle('CoverBadge', fontName='Helvetica-Bold', fontSize=10, leading=12, textColor=c_accent, spaceAfter=8)))
    story.append(Paragraph("UK Family Mediation Network<br/>AI-Search Engine & GEO Master Upgrade", title_style))
    story.append(Paragraph("A Comprehensive Strategic Blueprint for AI Search Engine Dominance (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews), Statutory Compliance, and High-Converting Customer Utilities", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=3, color=c_secondary, spaceAfter=22, spaceBefore=0))
    
    story.append(Paragraph("<b>Target Practice Network:</b> Alderton Family Mediation, Cavendish Family Mediation, and Mediation Portfolio Brands", meta_style))
    story.append(Paragraph("<b>Jurisdiction:</b> Strictly England & Wales (Family Procedure Rules 2010 Part 3, as amended 29 April 2024)", meta_style))
    story.append(Paragraph("<b>Core Strategic Focus:</b> Generative Engine Optimisation (GEO), Machine-Readable Manifests (<code>llms.txt</code>), Grounded Legal Depth, and Interactive Customer Decision Tools", meta_style))
    story.append(Paragraph("<b>Date:</b> November 2026 · Confidential Executive Plan", meta_style))
    
    story.append(Spacer(1, 35))
    
    cover_box = [
        [Paragraph("<b>EXECUTIVE STRATEGIC VISION:</b><br/>Search behavior has fundamentally shifted. Prospective mediation clients and referring professionals increasingly query AI assistants (ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews) for answers regarding MIAM requirements, divorce financial division, child arrangements, and mediation costs. Traditional search engine optimization focused solely on backlink quantity is no longer sufficient.<br/><br/>This Master Plan establishes a multi-brand digital architecture that guarantees compliance with Family Mediation Council (FMC) and Family Procedure Rules standards, eliminates programmatic doorway page risks, and deploys high-utility interactive calculators to secure market leadership and high-intent client enquiries across the UK family mediation landscape.", callout_style)]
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

    # ================= PAGE 2: DIAGNOSIS & BRAND PERSONAS =================
    story.append(Paragraph("1. Strategic Diagnosis: The AI-First Search Landscape (AEO & GEO)", h1_style))
    story.append(Paragraph("Across the digital legal landscape, modern AI discovery platforms evaluate web properties using criteria fundamentally different from traditional keyword algorithms. Generic, AI-written text that merely repeats common phrases ('amicable divorce', 'cost-effective alternative', 'putting children first') is averaged out and ignored by generative models. To establish commanding authority and secure frequent citations in AI responses, our mediation network implements three foundational pillars:", body_style))
    story.append(Spacer(1, 3))

    pillar_box = [
        [Paragraph("<b>Pillar 1: Machine-Readable Interfaces (<code>/llms.txt</code>)</b><br/>• A perfectly formatted, UTF-8 encoded manifest that provides AI crawlers with verified practice facts, statutory references, direct 40–70 word answers, and clear regional coverage.<br/>• Eliminates doorway page risks by collapsing repetitive regional deep links into clean parametric patterns under an <code>## Optional</code> structure.", body_style)],
        [Paragraph("<b>Pillar 2: Grounded 3-Tier Research & Anti-Slop Content</b><br/>• Replaces generic web scraping with a strict 3-tier research pipeline: 1. Authoritative primary statutes, 2. Specialist academic/statistical data (Nuffield, Cafcass), and 3. Proprietary mediator practice experience.<br/>• Banned cliché filters enforce natural, precise British English with concrete figures, statutory timescales, and court forms.", body_style)],
        [Paragraph("<b>Pillar 3: High-Converting Interactive Customer Tools</b><br/>• Engaging decision utilities (Mediation vs Court Cost Benchmark, Home Equity Splitter, MoJ Voucher Checker, Child Arrangements Planner) that answer urgent customer questions dynamically.<br/>• Crawlable static guides paired with interactive client components provide immediate value and direct booking conversion.", body_style)]
    ]
    t_pillar = Table(pillar_box, colWidths=[doc.width])
    t_pillar.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_bg_light),
        ('BOX', (0,0), (-1,-1), 1, c_border),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('TOPPADDING', (0,0), (-1,-1), 4.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4.5),
        ('LEFTPADDING', (0,0), (-1,-1), 9),
        ('RIGHTPADDING', (0,0), (-1,-1), 9),
    ]))
    story.append(t_pillar)
    story.append(Spacer(1, 6))

    story.append(Paragraph("2. Multi-Brand Editorial Strategy & Practice Personas", h1_style))
    story.append(Paragraph("To ensure search engines recognize each practice brand as an independent, primary authority, each website operates under a distinct editorial identity backed by proprietary mediator insights:", body_style))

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
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_brand)
    story.append(PageBreak())

    # ================= PAGE 3: STATUTORY MATRIX =================
    story.append(Paragraph("3. Statutory & Regulatory Compliance Guardrails", h1_style))
    story.append(Paragraph("Family mediation operates in a sensitive, strictly regulated legal environment in England and Wales. All content, tools, and manifests across the network adhere strictly to the following verified legal matrix:", body_style))
    story.append(Spacer(1, 3))

    stat_data = [
        [Paragraph("Regulatory Dimension", table_header), Paragraph("Statutory Source & Exact Legal Position", table_header), Paragraph("Strict Enforcement Mandate", table_header)],
        
        [Paragraph("Statutory Basis", table_cell_bold),
         Paragraph("Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10 of the Children and Families Act 2014.", table_cell),
         Paragraph("Never cite non-existent 'FPR 2024'. Cite the 2010 rules as amended 29 April 2024.", table_cell)],
         
        [Paragraph("FMC Accreditation", table_cell_bold),
         Paragraph("The Family Mediation Council (FMC) accredits individual mediators (FMCA), not marketing practices or corporate entities.", table_cell),
         Paragraph("State: 'Mediators accredited by the Family Mediation Council (FMCA)' + mediator names and registration numbers. Ban 'Premier'.", table_cell)],
         
        [Paragraph("MIAM Court Requirement", table_cell_bold),
         Paragraph("Mandatory attendance applies to the applicant prior to submitting Form C100 (children) or Form A (finances), unless exempt.", table_cell),
         Paragraph("Attending a MIAM is not mandatory mediation. Mediation remains strictly voluntary. Detail valid statutory exemptions.", table_cell)],
         
        [Paragraph("Cost Sanctions Hedging", table_cell_bold),
         Paragraph("Under amended FPR Part 28.3, courts may take into account unreasonable refusal to mediate when deciding costs.", table_cell),
         Paragraph("Always hedge: Applies primarily to financial remedy proceedings; cost sanctions in child proceedings remain rare.", table_cell)],
         
        [Paragraph("Certificate Validity", table_cell_bold),
         Paragraph("Court application forms signed by an authorized FMCA mediator remain valid for strictly 4 months from the MIAM date.", table_cell),
         Paragraph("Explicitly state the 4-month filing window on all MIAM service pages and FAQs.", table_cell)],
         
        [Paragraph("MoJ £500 Voucher Scheme", table_cell_bold),
         Paragraph("Non-means-tested government grant up to £500 per eligible family for child dispute mediation. Administered by FMC for MoJ.", table_cell),
         Paragraph("Cannot cover initial MIAM fee. Applies only to qualifying joint sessions. Maintain a 'last checked' date.", table_cell)],
         
        [Paragraph("Legal Enforceability", table_cell_bold),
         Paragraph("Mediation proposals (MOU and OFS) are not legally binding until submitted to court and sealed as an approved Consent Order.", table_cell),
         Paragraph("State clearly: Consent orders via Form D81 (finances) or Section 8 (children) require independent legal advice.", table_cell)],
         
        [Paragraph("Domestic Abuse Safeguarding", table_cell_bold),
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
        ('TOPPADDING', (0,0), (-1,-1), 3.8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.8),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_stat)
    story.append(PageBreak())

    # ================= PAGE 4: 100 TOPICS & 1,000 ANSWER LIBRARY =================
    story.append(Paragraph("4. The 100-Topic Niche Content Bank & 1,000 AI Answer Library", h1_style))
    story.append(Paragraph("High-intent long-tail search queries are driven by specific real-world disputes rather than broad legal concepts. Content production is organized into 10 structured thematic clusters:", body_style))

    cluster_data = [
        [Paragraph("Cluster ID & Topic Theme", table_header), Paragraph("Key Representative Disputes Addressed", table_header), Paragraph("Strategic Priority", table_header)],
        [Paragraph("01. Children: Holidays, Passports & Travel", table_cell_bold), Paragraph("Who holds passports post-separation, foreign travel disputes, dividing 6-week summer breaks, alternating Christmas.", table_cell), Paragraph("Priority 2 (High Intent)", table_cell)],
        [Paragraph("02. Schools & Childcare Logistics", table_cell_bold), Paragraph("Disagreements over school choice, school run logistics across areas, school uniform costs, private school fees.", table_cell), Paragraph("Priority 2 (High Intent)", table_cell)],
        [Paragraph("03. 50/50 Parenting & Changing Routines", table_cell_bold), Paragraph("Does 50/50 mean 7 nights, shift-work arrangements, teenage resistance to rotas, trial parenting plans.", table_cell), Paragraph("Priority 2 (High Intent)", table_cell)],
        [Paragraph("04. Moving Home & Relocation", table_cell_bold), Paragraph("Parent moving 50 miles away, moving near family, long-distance travel costs sharing, relocation for work.", table_cell), Paragraph("<font color='#b45309'><b>Priority 1 (Urgent Launch)</b></font>", table_cell)],
        [Paragraph("05. New Partners & Extended Families", table_cell_bold), Paragraph("Introducing new partners ground rules, overnight stays, step-parent roles, grandparent contact rights.", table_cell), Paragraph("Priority 4 (Supporting)", table_cell)],
        [Paragraph("06. The Family Home & Matrimonial Mortgage", table_cell_bold), Paragraph("Neither can afford buyout, delaying house sale until school ends, valuation disputes, mortgage company release.", table_cell), Paragraph("<font color='#b45309'><b>Priority 1 (Urgent Launch)</b></font>", table_cell)],
        [Paragraph("07. Deposits, Inheritance & Family Money", table_cell_bold), Paragraph("Parental deposit gifts vs loans, inheritance used to pay off mortgage, inheritance received post-separation.", table_cell), Paragraph("<font color='#b45309'><b>Priority 1 (Urgent Launch)</b></font>", table_cell)],
        [Paragraph("08. Pensions, Bonuses & Employment Changes", table_cell_bold), Paragraph("Final salary pensions (CEVs), offsetting pension vs house equity, bonuses received post-separation, job loss.", table_cell), Paragraph("Priority 3 (Complex Finance)", table_cell)],
        [Paragraph("09. Debt, Savings & Spending Disputes", table_cell_bold), Paragraph("Joint credit card debt, joint overdrafts, car finance, hidden savings, cryptocurrency division, children's accounts.", table_cell), Paragraph("Priority 3 (Complex Finance)", table_cell)],
        [Paragraph("10. Business Assets & Irregular Incomes", table_cell_bold), Paragraph("Co-owning a business, limited company shareholding, freelance income, separating while living together, pets.", table_cell), Paragraph("Priority 3 (Complex Finance)", table_cell)]
    ]
    t_cluster = Table(cluster_data, colWidths=[140, 264, 100])
    t_cluster.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_secondary),
        ('GRID', (0,0), (-1,-1), 0.5, c_border),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 2.8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.8),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_cluster)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>The 1,000 AI Answer Library Integration:</b> The library's 1,000 granular question drafts (across 12 categories: 533 High-Intent / 467 Informational) are consolidated into 10–15 question topic hubs with Schema.org <code>FAQPage</code> markup. Publishing thin single-question pages is strictly avoided to protect against search engine doorway penalties.", body_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("<b>The Standard 6-Step Article Format:</b> Every long-tail article is constructed in this sequence: 1. Open with specific conflict $\rightarrow$ 2. Practical discussion points $\rightarrow$ 3. Mediator facilitation $\rightarrow$ 4. Legal boundaries $\rightarrow$ 5. Focused FAQs $\rightarrow$ 6. MIAM booking CTA.", body_style))
    story.append(PageBreak())

    # ================= PAGE 5: CALCULATORS SUITE =================
    story.append(Paragraph("5. Customer Utilities & Interactive Calculator Suite (All 13 Tools)", h1_style))
    story.append(Paragraph("Interactive decision tools deliver higher user dwell time, improved conversion, and frequent AI assistant recommendations. A comprehensive suite of 10 core calculators + 3 standout AI utilities is architected in <code>@mediation/core</code>:", body_style))

    calc_data = [
        [Paragraph("#", table_header), Paragraph("Tool / Utility Name", table_header), Paragraph("Core User Inputs & Outputs", table_header), Paragraph("Status & Deployment Architecture", table_header)],
        
        [Paragraph("1", table_cell_bold),
         Paragraph("Mediation vs Court Cost Benchmark Tool", table_cell_bold),
         Paragraph("<b>Inputs:</b> Number of sessions, participants, voucher grant.<br/><b>Outputs:</b> Indicative private mediation fee (£600-£1,200) vs court litigation costs (£15,000-£35,000+).", table_cell),
         Paragraph("<font color='#047857'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/mediation-cost-calculator/</code> on Alderton & Cavendish. Schema: <code>SoftwareApplication</code>.", table_cell)],
         
        [Paragraph("2", table_cell_bold),
         Paragraph("Family Home Equity & Mortgage Calculator", table_cell_bold),
         Paragraph("<b>Inputs:</b> Property gross valuation, mortgage balance, selling costs.<br/><b>Outputs:</b> Net distributable equity balance, 50/50 and custom division scenario modeling.", table_cell),
         Paragraph("<font color='#047857'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/home-equity-calculator/</code> on Alderton & Cavendish. Worked case examples.", table_cell)],
         
        [Paragraph("3", table_cell_bold),
         Paragraph("MoJ £500 Voucher Scheme Checker", table_cell_bold),
         Paragraph("<b>Inputs:</b> Step-by-step diagnostic questionnaire on child dispute nature.<br/><b>Outputs:</b> Instant grant qualification assessment and MIAM booking pathway.", table_cell),
         Paragraph("<font color='#047857'><b>DEPLOYED & LIVE</b></font><br/>Routes: <code>/tools/voucher-scheme-calculator/</code> on Alderton & Cavendish. Non-means-tested check.", table_cell)],
         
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
        ('TOPPADDING', (0,0), (-1,-1), 1.8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1.8),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_calc)
    story.append(PageBreak())

    # ================= PAGE 6: ROADMAP & OUTCOMES =================
    story.append(Paragraph("6. 4-Phase Implementation Roadmap & Operational Capacity", h1_style))
    story.append(Paragraph("The rollout is strictly sequenced across 4 execution phases, adhering to the team operational capacity standards:", body_style))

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
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_bg_light]),
    ]))
    story.append(t_phase)
    story.append(Spacer(1, 6))

    story.append(Paragraph("7. Expected Strategic & Business Outcomes", h1_style))

    outcomes_box = [
        [Paragraph("<b>1. AI Engine Platform Citations (ChatGPT, Perplexity, Copilot, Gemini):</b><br/>• <i>Strategic Target (60–90 Days):</i> <b>50 to 100+ verified AI platform citations</b> across our mediation practices. Clean, UTF-8 <code>/llms.txt</code> files, combined with 40–70 word direct answer blocks, provide the exact syntax AI engines require to cite our practices in response to local and national mediation queries.", body_style)],
        [Paragraph("<b>2. Total Protection Against Algorithmic Doorway Penalties:</b><br/>• By replacing repetitive location deep links with clean parametric URI patterns and <code>## Optional</code> headers, the portfolio eliminates thin-content risks while maintaining strong local discovery across Suffolk, Essex, Kent, and Sussex.", body_style)],
        [Paragraph("<b>3. Long-Tail Search Intent Dominance:</b><br/>• Positioning our content around specific active disputes (e.g. 'who keeps passports post-separation', 'mortgage buyout affordability', 'pension offsetting in mediation') captures prospective clients at peak consideration.", body_style)],
        [Paragraph("<b>4. Higher Engagement & Qualified MIAM Enquiries:</b><br/>• Interactive calculators (Mediation Cost, Home Equity, Voucher Diagnostic, Parenting Planner) provide immediate value, establish credibility, and guide visitors seamlessly into booking an initial MIAM assessment.", body_style)],
        [Paragraph("<b>5. 100% Audit-Proof Regulatory Compliance:</b><br/>• Complete, verifiable alignment with Family Mediation Council (FMC) accreditation standards, HMCTS designated family courts, and Ministry of Justice voucher rules.", body_style)]
    ]
    t_out = Table(outcomes_box, colWidths=[doc.width])
    t_out.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f8fafc")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#cbd5e1")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_out)

    doc.build(story, canvasmaker=ClientNumberedCanvas)
    print("Exact 6-Page Client Edition PDF generated successfully:", filename)

if __name__ == '__main__':
    client_pdf_path = '/mnt/d/Jason Local Sites/mediation new/gemini/handoff/UK_Family_Mediation_Master_Plan_Client_Edition.pdf'
    build_client_pdf(client_pdf_path)
    copy_path = '/mnt/d/Jason Local Sites/mediation new/gemini/Upgrades Requirements/UK_Family_Mediation_Master_Plan_Client_Edition.pdf'
    import shutil
    shutil.copyfile(client_pdf_path, copy_path)
    print("Copied to:", copy_path)
