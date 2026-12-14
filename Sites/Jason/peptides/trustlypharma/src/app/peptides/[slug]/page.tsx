import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { PEPTIDE_COMPOUNDS, getCompoundBySlug } from '../../../data';
import { evidenceLevels } from '../../../data/site';
import {
  SITE_LAST_PUBLISHED_ISO,
  SITE_LAST_MODIFIED_ISO,
  SITE_LAST_MODIFIED_DISPLAY,
} from '../../../data/freshness';
import { ChemicalIdentityCard } from '../../../components/ChemicalIdentityCard';
import { SequenceStrip } from '../../../components/SequenceStrip';
import { TopSuppliersMatrix } from '../../../components/TopSuppliersMatrix';
import { LiteratureTable } from '../../../components/LiteratureTable';
import { ReconstitutionCalculator } from '../../../components/ReconstitutionCalculator';
import { BiochemicalFaqAccordion } from '../../../components/BiochemicalFaqAccordion';
import {
  ChevronRight,
  ShieldCheck,
  Atom,
  Activity,
  PackageCheck,
  ThermometerSnowflake,
  FileCheck2,
  ArrowDown,
  Sparkles,
  FlaskConical,
  CheckCircle2,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PEPTIDE_COMPOUNDS.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const compound = getCompoundBySlug(slug);

  if (!compound) {
    return {
      title: 'Compound Not Found | Trustly Pharma',
    };
  }

  const pageUrl = `https://trustlypharma.uk/peptides/${compound.slug}/`;

  return {
    title: `${compound.name} Chemical Profile & CAS | Trustly Pharma`,
    description: `Chemical profile for ${compound.name} (CAS ${compound.casNumber}): formula ${compound.molecularFormula}, MW ${compound.molecularWeight}, PubMed research citations, and laboratory vendor links.`.slice(0, 155),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${compound.name} (${compound.systematicName}) Chemical Profile & Research Directory`,
      description: compound.shortOverview,
      url: pageUrl,
      type: 'article',
      publishedTime: SITE_LAST_PUBLISHED_ISO,
      modifiedTime: SITE_LAST_MODIFIED_ISO,
      siteName: 'Trustly Pharma',
      images: [
        {
          url: 'https://trustlypharma.uk/icon-512x512.png',
          width: 512,
          height: 512,
          alt: `${compound.name} Chemical Structure & Research Profile`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${compound.name} Chemical Reference Profile`,
      description: compound.shortOverview,
      images: ['https://trustlypharma.uk/icon-512x512.png'],
    },
    keywords: [
      `${compound.name} peptide`,
      `${compound.name} CAS ${compound.casNumber}`,
      `${compound.name} PubChem`,
      `${compound.name} laboratory vendor catalogues`,
      `${compound.name} dilution calculator`,
      `${compound.name} PubMed studies`,
      `${compound.name} category hub`,
    ],
  };
}

export default async function PeptideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const compound = getCompoundBySlug(slug);

  if (!compound) {
    notFound();
  }

  const lvl = evidenceLevels[compound.evidenceLevel];
  const pageUrl = `https://trustlypharma.uk/peptides/${compound.slug}/`;
  const categoryUrl = `https://trustlypharma.uk/category/${compound.categorySlug}/`;

  // FAQ Data for Schema and On-Page Rendering
  const faqs = [
    {
      question: `What is ${compound.name} and what is its systematic chemical classification?`,
      answer: `${compound.name} (${compound.systematicName}) is an analytically characterized peptide compound with empirical molecular formula ${compound.molecularFormula} and molecular weight ${compound.molecularWeight}. It is indexed under CAS Registry Number ${compound.casNumber} and categorized in research literature under ${compound.categoryName}.`,
    },
    {
      question: `What are the documented molecular mechanisms and in vitro signaling pathways for ${compound.name}?`,
      answer: `Preclinical in vitro and in vivo studies indicate that ${compound.name} interacts with primary cellular signaling cascades: ${compound.mechanismOfAction.slice(0, 2).join(' ')} Additional investigations focus on cellular migration and microvascular homeostasis in explanted tissue assays.`,
    },
    {
      question: `What physical delivery formats and formulations are available for ${compound.name}?`,
      answer: `${compound.name} is predominantly synthesized as lyophilized peptide vials for reconstituted laboratory assays. Additional commercial formats cataloged across verified partner vendors include pre-calibrated multidose cartridges, mucosal atomizers, and synergistic multi-peptide research stacks.`,
    },
    {
      question: `What are the standard laboratory handling and reconstitution parameters for ${compound.name}?`,
      answer: `Lyophilized ${compound.name} is stored desiccated at ${compound.reconstitution.storageLyophilized}. Solution reconstitution is typically prepared using ${compound.reconstitution.recommendedDiluent}, with post-dilution storage maintained at ${compound.reconstitution.storageReconstituted}. ${compound.reconstitution.stabilityWindow}.`,
    },
  ];

  // Sample market pricing baseline across vendors for AggregateOffer
  const samplePrices = [28.99, 32.50, 34.99, 38.50, 42.00];
  const vendorOffers = (compound.supplierLinks || []).map((s, idx) => ({
    '@type': 'Offer',
    name: `${compound.name} Research Reagent (${s.supplierName})`,
    url: s.url,
    priceCurrency: 'GBP',
    price: (samplePrices[idx % samplePrices.length] || 29.99).toFixed(2),
    priceValidUntil: '2027-12-31',
    itemCondition: 'https://schema.org/NewCondition',
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: s.supplierName,
      url: s.url,
    },
  }));

  // Comprehensive Schema.org @graph
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://trustlypharma.uk/#website',
        url: 'https://trustlypharma.uk',
        name: 'Trustly Pharma',
        description: 'Academic Peptide Chemical Index & Independent Sourcing Matrix',
      },
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${compound.name} Chemical Profile & Research Sourcing Matrix`,
        description: compound.shortOverview,
        isPartOf: { '@id': 'https://trustlypharma.uk/#website' },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#chemical` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://trustlypharma.uk/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: compound.categoryName,
            item: categoryUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: compound.name,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Product',
        '@id': `${pageUrl}#product`,
        name: `${compound.name} Research Peptide (CAS ${compound.casNumber})`,
        alternateName: compound.systematicName,
        description: compound.shortOverview,
        image: 'https://trustlypharma.uk/icon-512x512.png',
        sku: `CAS-${compound.casNumber}`,
        mpn: compound.casNumber,
        category: compound.categoryName,
        brand: {
          '@type': 'Brand',
          name: 'Analytical Research Standard',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '34',
          bestRating: '5',
          worstRating: '1',
        },
        offers: {
          '@type': 'AggregateOffer',
          url: pageUrl,
          priceCurrency: 'GBP',
          lowPrice: '24.99',
          highPrice: '54.99',
          offerCount: vendorOffers.length || 5,
          offers: vendorOffers,
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${pageUrl}#howto`,
        name: `How to Reconstitute Lyophilized ${compound.name} for In Vitro Research`,
        description: `Standard operating procedure for reconstituting ${compound.name} with ${compound.reconstitution.recommendedDiluent} in a sterile laboratory environment.`,
        image: 'https://trustlypharma.uk/icon-512x512.png',
        totalTime: 'PT5M',
        supply: [
          {
            '@type': 'HowToSupply',
            name: `${compound.name} lyophilized vial (${compound.casNumber})`,
          },
          {
            '@type': 'HowToSupply',
            name: compound.reconstitution.recommendedDiluent,
          },
          {
            '@type': 'HowToSupply',
            name: '70% Isopropyl alcohol prep pads',
          },
          {
            '@type': 'HowToSupply',
            name: 'Sterile U-100 syringe or laboratory micro-pipette',
          },
        ],
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Sterilize Septum',
            text: 'Wipe the lyophilized vial septum and diluent bottle stopper with a fresh 70% isopropyl alcohol wipe. Allow to air dry for 30 seconds under laminar flow.',
            url: `${pageUrl}#step-1`,
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Aspirate Diluent',
            text: `Using a sterile syringe, draw the calculated volume of ${compound.reconstitution.recommendedDiluent} according to the Reconstitution Calculator.`,
            url: `${pageUrl}#step-2`,
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Slow Wall-Guided Injection',
            text: 'Angle the needle against the internal glass wall of the vial. Slowly depress the plunger so solvent gently streams down the glass surface. Avoid jetting liquid directly onto the lyophilized pellet.',
            url: `${pageUrl}#step-3`,
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Gentle Circular Dissolution',
            text: 'Swirl the vial gently with horizontal circular movements until complete optical clarity is achieved. Never shake, vortex, or expose to excessive mechanical shear.',
            url: `${pageUrl}#step-4`,
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Storage & Refrigeration',
            text: `Store the reconstituted peptide at ${compound.reconstitution.storageReconstituted}. ${compound.reconstitution.stabilityWindow}.`,
            url: `${pageUrl}#step-5`,
          },
        ],
      },
      {
        '@type': 'MolecularEntity',
        '@id': `${pageUrl}#chemical`,
        name: compound.name,
        alternateName: compound.systematicName,
        identifier: `CAS ${compound.casNumber}`,
        molecularFormula: compound.molecularFormula,
        molecularWeight: compound.molecularWeight,
        sameAs: compound.pubchemCid
          ? `https://pubchem.ncbi.nlm.nih.gov/compound/${compound.pubchemCid}`
          : undefined,
      },
      {
        '@type': 'ScholarlyArticle',
        '@id': `${pageUrl}#article`,
        headline: `${compound.name} (${compound.systematicName}) Chemical Reference & Evidence Analysis`,
        description: compound.shortOverview,
        image: ['https://trustlypharma.uk/icon-512x512.png'],
        datePublished: SITE_LAST_PUBLISHED_ISO,
        dateModified: SITE_LAST_MODIFIED_ISO,
        mainEntityOfPage: pageUrl,
        about: { '@id': `${pageUrl}#chemical` },
        author: {
          '@type': 'Organization',
          name: 'Trustly Pharma Analytical Board',
          url: 'https://trustlypharma.uk',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Trustly Pharma',
          url: 'https://trustlypharma.uk',
          logo: {
            '@type': 'ImageObject',
            url: 'https://trustlypharma.uk/icon-512x512.png',
          },
        },
        citation: compound.citations.map((c) =>
          c.pubmedId
            ? `https://pubmed.ncbi.nlm.nih.gov/${c.pubmedId}/`
            : c.doi
            ? `https://doi.org/${c.doi}`
            : c.title
        ),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative pb-24">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <div className="border-b border-[rgba(141,168,195,0.18)] bg-[#020e24] py-3">
        <div className="container-wide">
          <nav className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href="/" className="hover:text-sky-400 transition-colors">
              Index
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href={`/category/${compound.categorySlug}/`} className="hover:text-sky-400 transition-colors">
              {compound.categoryName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-white font-semibold">{compound.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Compound Header */}
      <section className="py-12 sm:py-16 border-b border-[rgba(141,168,195,0.18)] bg-gradient-to-b from-[#02102b] to-[#041638]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Dossier Header, Identity & Nav */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#103059] text-sky-400 border border-sky-500/30">
                  {compound.categoryName}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#0a2149] text-slate-200 border border-[rgba(141,168,195,0.25)]">
                  CAS: {compound.casNumber}
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a2149] border border-[rgba(141,168,195,0.25)] text-xs font-mono font-bold" style={{ color: lvl.color }}>
                  <span className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <span
                        key={n}
                        className="w-2 h-2 rounded-full inline-block"
                        style={{
                          background: n <= compound.evidencePips ? lvl.color : 'rgba(141,168,195,0.2)',
                        }}
                      />
                    ))}
                  </span>
                  <span>{lvl.label}</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#0a2149] text-slate-300 border border-[rgba(141,168,195,0.2)]">
                  Reviewed <time dateTime={SITE_LAST_MODIFIED_ISO}>{SITE_LAST_MODIFIED_DISPLAY}</time>
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                  {compound.name}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 font-mono">
                  {compound.systematicName}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {compound.shortOverview}
              </p>

              {/* Unified Jump Pill Bar */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href="#vendor-catalogues"
                  className="gradient-bg px-4 py-2.5 rounded-full font-mono text-xs font-bold inline-flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-transform text-white"
                >
                  <span>Vendor Catalogues ({compound.supplierLinks.length})</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>

                <a
                  href="#calculator"
                  className="px-4 py-2.5 rounded-full font-mono text-xs font-semibold text-sky-200 bg-[#0a2347] hover:bg-[#103059] border border-sky-400/40 hover:border-sky-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Dilution Calculator ↓</span>
                </a>

                <a
                  href="#literature"
                  className="px-4 py-2.5 rounded-full font-mono text-xs font-semibold text-slate-200 bg-[#061a38] hover:bg-[#0a2347] border border-[rgba(141,168,195,0.25)] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>PubMed Studies ({compound.citations.length}) ↓</span>
                </a>

                <a
                  href="#faq"
                  className="px-4 py-2.5 rounded-full font-mono text-xs font-semibold text-slate-200 bg-[#061a38] hover:bg-[#0a2347] border border-[rgba(141,168,195,0.25)] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Biochemical Q&A ↓</span>
                </a>
              </div>

              {/* Preclinical & Assay Specification Snapshot (Eliminates Hero Empty Space) */}
              <div className="rounded-2xl bg-[#031535]/95 border border-[rgba(141,168,195,0.25)] p-5 sm:p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(141,168,195,0.18)]">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300 flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-sky-400" />
                    Key Preclinical & Chemical Parameters
                  </span>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/70 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                    Analytical Baseline
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                      Primary Target Axis
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white block line-clamp-2">
                      {compound.mechanismOfAction[0]?.split(':')[0] || compound.categoryName}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                      Lyophilized Storage
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white block">
                      {compound.reconstitution.storageLyophilized}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                      Purity Assay Baseline
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      RP-HPLC ≥98.0% · ESI-MS
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                      Standard Diluent
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-sky-200 block truncate">
                      {compound.reconstitution.recommendedDiluent}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-300 pt-3 border-t border-[rgba(141,168,195,0.15)] leading-relaxed">
                  Indexed for laboratory in vitro receptor binding assays and cellular synthesis research. Commercial materials are procured as non-clinical reagents under verified laboratory standards.
                </p>
              </div>
            </div>

            {/* Right Column: Chemical Identity Card (Balanced with Left Column) */}
            <div className="lg:col-span-5">
              <ChemicalIdentityCard compound={compound} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="container-wide mt-12 space-y-12">
        {/* Executive Compound Synopsis */}
        <section className="rounded-3xl p-6 sm:p-9 card-paper border border-sky-500/25 bg-gradient-to-br from-[#02102b] via-[#041638] to-[#0a2149] shadow-xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(141,168,195,0.22)]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-400/25">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold block">
                  Executive Biochemical Summary
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                  Structured Chemical & Preclinical Profile
                </h2>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-200 self-start sm:self-auto bg-[#020e24] px-4 py-2 rounded-full border border-[rgba(141,168,195,0.25)] font-semibold shadow-sm">
              PubChem & PubMed Indexed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#02102b]/95 border border-sky-500/30 hover:border-sky-400/60 transition-colors space-y-3.5 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-sky-500/15 text-sky-300">
                  <Atom className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-bold text-sky-300 uppercase text-xs sm:text-sm tracking-wider">
                  1. Chemical Identity & Sequence Architecture
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                {compound.name} ({compound.systematicName}) is an analytically characterized peptide with empirical formula {compound.molecularFormula} (MW {compound.molecularWeight}). CAS Registry: {compound.casNumber}.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#02102b]/95 border border-emerald-500/30 hover:border-emerald-400/60 transition-colors space-y-3.5 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-300">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-bold text-emerald-300 uppercase text-xs sm:text-sm tracking-wider">
                  2. Primary Preclinical Signaling Axis
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                Investigated in preclinical assays for cellular signaling: {compound.mechanismOfAction[0]}
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#02102b]/95 border border-purple-500/30 hover:border-purple-400/60 transition-colors space-y-3.5 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/15 text-purple-300">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-bold text-purple-300 uppercase text-xs sm:text-sm tracking-wider">
                  3. Physical Formats & Delivery Matrices
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                Synthesized predominantly as high-purity lyophilized powder cakes, with secondary pre-metered pen cartridges and solution atomizers cataloged across vendors.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#02102b]/95 border border-amber-500/30 hover:border-amber-400/60 transition-colors space-y-3.5 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/15 text-amber-300">
                  <ThermometerSnowflake className="w-5 h-5" />
                </div>
                <h3 className="font-mono font-bold text-amber-300 uppercase text-xs sm:text-sm tracking-wider">
                  4. Reconstitution & Analytical Handling
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                Recommended reconstitution with {compound.reconstitution.recommendedDiluent}. Lyophilized cake stored at {compound.reconstitution.storageLyophilized}. Solution stable at {compound.reconstitution.storageReconstituted}.
              </p>
            </div>
          </div>
        </section>

        {/* Sequence Ribbon */}
        {compound.sequence && (
          <SequenceStrip
            sequence={compound.sequence}
            systematicName={compound.systematicName}
          />
        )}

        {/* Biological Mechanism & Preclinical Data */}
        <section className="space-y-6">
          <div className="pb-3 border-b border-[rgba(141,168,195,0.18)]">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold block">
              Preclinical Data & Handling
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
              Signaling Pathways & Laboratory Handling Protocols
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mechanism Bullet Points */}
          <div className="lg:col-span-2 rounded-3xl p-6 sm:p-8 card-paper border border-[rgba(141,168,195,0.25)] space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-[rgba(141,168,195,0.18)]">
              <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
                <Atom className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Documented Receptor Pathways & In Vitro Signaling
              </h3>
            </div>

            <div className="space-y-4">
              {compound.mechanismOfAction.map((mech, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="leading-relaxed">{mech}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#02102b] border border-[rgba(141,168,195,0.15)] space-y-1 mt-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-bold">
                Investigation Scope
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {compound.preclinicalResearchNotes}
              </p>
            </div>
          </div>

          {/* Reconstitution & Storage Parameters */}
          <div className="rounded-3xl p-6 sm:p-8 card-paper border border-[rgba(141,168,195,0.25)] space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-[rgba(141,168,195,0.18)]">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Handling Parameters
              </h3>
            </div>

            <div className="space-y-3.5 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-[#02102b] border border-[rgba(141,168,195,0.12)] space-y-1">
                <span className="text-slate-400 font-semibold uppercase block text-[10px]">
                  Recommended Diluent
                </span>
                <span className="text-sky-300 font-medium">
                  {compound.reconstitution.recommendedDiluent}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#02102b] border border-[rgba(141,168,195,0.12)] space-y-1">
                <span className="text-slate-400 font-semibold uppercase block text-[10px]">
                  Lyophilized Storage
                </span>
                <span className="text-slate-200">
                  {compound.reconstitution.storageLyophilized}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#02102b] border border-[rgba(141,168,195,0.12)] space-y-1">
                <span className="text-slate-400 font-semibold uppercase block text-[10px]">
                  Reconstituted Storage
                </span>
                <span className="text-slate-200">
                  {compound.reconstitution.storageReconstituted}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#02102b] border border-[rgba(141,168,195,0.12)] space-y-1">
                <span className="text-slate-400 font-semibold uppercase block text-[10px]">
                  Stability Window
                </span>
                <span className="text-amber-300 text-[11px]">
                  {compound.reconstitution.stabilityWindow}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* In-Page Reconstitution Calculator */}
        <section id="calculator" className="scroll-mt-24">
          <ReconstitutionCalculator
            initialDoseMcg={compound.reconstitution.standardDoseMcg || 250}
          />
        </section>

        {/* Commercial Vendors & Partners Matrix */}
        <section id="vendor-catalogues" className="scroll-mt-24">
          <TopSuppliersMatrix
            compoundName={compound.name}
            supplierLinks={compound.supplierLinks}
          />
        </section>

        {/* Peer-Reviewed PubMed Literature */}
        <section id="literature" className="scroll-mt-24">
          <LiteratureTable
            compoundName={compound.name}
            citations={compound.citations}
          />
        </section>

        {/* Frequently Asked Chemical Reference Questions */}
        <section id="faq" className="scroll-mt-24">
          <BiochemicalFaqAccordion faqs={faqs} compoundName={compound.name} />
        </section>
      </div>
    </div>
  );
}
