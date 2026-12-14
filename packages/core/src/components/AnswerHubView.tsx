import React from 'react';
import Link from 'next/link';
import { BrandConfig } from '../types';
import { SITE_LAST_MODIFIED_ISO, SITE_LAST_MODIFIED_DISPLAY } from '../config/freshness';
import { AnswerHub } from '../data/answer-hubs';
import { Breadcrumbs } from './Breadcrumbs';
import { FAQSection } from './FAQSection';
import { generateFAQSchema, generateAnswerHubArticleSchema } from '../seo/schema';
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  ScalesOfJusticeIcon,
  PhoneCallIcon,
  AlertTriangleIcon,
} from './Icons';

interface AnswerHubViewProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
  hub: AnswerHub;
  allHubs: AnswerHub[];
}

export const AnswerHubView: React.FC<AnswerHubViewProps> = ({
  brand,
  brandVariant = 'alderton',
  hub,
  allHubs,
}) => {
  const isAlderton = brandVariant === 'alderton';
  const pageUrl = `${brand.siteUrl}/answers/${hub.slug}/`;
  const articleSchema = generateAnswerHubArticleSchema(brand, {
    title: hub.title,
    description: hub.metaDescription,
    url: pageUrl,
    section: hub.categoryName,
    datePublished: '2026-12-07T09:00:00+00:00',
    dateModified: SITE_LAST_MODIFIED_ISO,
    inGraph: true,
  });
  const faqSchema = generateFAQSchema(hub.faqs, pageUrl, true);
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [articleSchema, ...(faqSchema ? [faqSchema] : [])],
  };
  const siblingHubs = allHubs.filter((h) => h.slug !== hub.slug).slice(0, 3);

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <Breadcrumbs
        items={[
          { label: 'Q&A Answer Hubs', href: '/answers/' },
          { label: hub.categoryName, href: `/answers/${hub.slug}/` },
        ]}
      />

      {/* Hero */}
      <section className={`${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'} text-white py-14 lg:py-20`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <ScalesOfJusticeIcon className="w-3.5 h-3.5 text-amber-400" />
              <span>{hub.categoryName} - Knowledge Hub</span>
            </span>
            <span className="text-xs font-medium text-slate-300">
              Published <time dateTime="2026-12-07T09:00:00+00:00">7 December 2026</time> · Updated{' '}
              <time dateTime={SITE_LAST_MODIFIED_ISO}>{SITE_LAST_MODIFIED_DISPLAY}</time>
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight">
            {hub.title}
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
            {hub.blufSummary}
          </p>
        </div>
      </section>

      {/* Statutory Summary Matrix Table */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-serif font-bold text-slate-950">
            Statutory Reference &amp; Procedural Matrix
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm text-slate-700">
              <thead className={`${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'} text-white text-xs uppercase tracking-wider`}>
                <tr>
                  <th className="p-4">Core Issue</th>
                  <th className="p-4">Mediation Rule (England &amp; Wales)</th>
                  <th className="p-4">Authoritative Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {hub.tableRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                    <td className="p-4 font-bold text-slate-950">{row.topic}</td>
                    <td className="p-4">{row.mediationRule}</td>
                    <td className="p-4 font-semibold text-amber-800">{row.statutoryRef}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
            <div>
              Official Statutory Authorities:{' '}
              <a href="https://www.familymediationcouncil.org.uk/" target="_blank" rel="noopener noreferrer" className="underline font-bold text-slate-900">
                Family Mediation Council
              </a>{' '}
              |{' '}
              <a href="https://www.gov.uk/looking-after-children-divorce" target="_blank" rel="noopener noreferrer" className="underline font-bold text-slate-900">
                GOV.UK Guidance
              </a>{' '}
              |{' '}
              <a href="https://www.legislation.gov.uk/uksi/2010/2955/part/3" target="_blank" rel="noopener noreferrer" className="underline font-bold text-slate-900">
                FPR 2010 Part 3
              </a>
            </div>
            <div className="flex flex-wrap gap-3 font-bold">
              <Link href={`/tools/${hub.relatedToolSlug}/`} className="text-amber-800 hover:underline">
                {hub.relatedToolLabel} &rarr;
              </Link>
              <Link href={`/services/${hub.relatedServiceSlug}/`} className="text-amber-800 hover:underline">
                {hub.relatedServiceLabel} &rarr;
              </Link>
              <Link href={`/blog/${hub.relatedBlogSlug}/`} className="text-amber-800 hover:underline">
                {hub.relatedBlogLabel} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main 10 Q&As */}
      <FAQSection
        title={`10 Essential Questions on ${hub.categoryName}`}
        subtitle="Curated guidance aligned with Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10, Children and Families Act 2014."
        faqs={hub.faqs}
      />

      {/* Safeguarding & Sibling Hubs Spiderweb */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl p-5 bg-rose-50 border border-rose-200 flex items-start gap-3">
            <AlertTriangleIcon className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <p className="text-xs text-rose-950 leading-relaxed">
              <strong>Safeguarding &amp; Introducer Notice (Last verified 14-11-2026):</strong> Mediation is strictly unsuitable where domestic abuse, coercive control, or child protection risks exist. In immediate danger call <strong>999</strong> or the Freephone National Domestic Abuse Helpline on <strong>0808 2000 247</strong>. {brand.brandName} operates as an introductory service connecting clients with independent FMCA-accredited mediators and does not provide formal legal advice.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-slate-950">
              Explore More Thematic Q&amp;A Hubs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {siblingHubs.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/answers/${sib.slug}/`}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-500 transition flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block mb-1">
                      {sib.categoryName}
                    </span>
                    <div className="text-sm font-serif font-bold text-slate-950 group-hover:text-amber-700 mb-2">
                      {sib.title}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800">
                    <span>Read 10 Q&amp;As</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className={`p-6 sm:p-8 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 ${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'}`}>
            <div className="space-y-1">
              <h3 className="text-xl font-serif font-bold">
                Arrange an Individual MIAM Assessment
              </h3>
              <p className="text-xs text-slate-300 max-w-lg">
                Connect privately with an independent FMCA-accredited mediator via secure video or designated regional rooms.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact/"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
              >
                Book MIAM Consultation
              </Link>
              <a
                href={`tel:${brand.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
              >
                <PhoneCallIcon className="w-3.5 h-3.5 text-amber-400" />
                <span data-cmd-contact="phone">{brand.formattedPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface AnswerIndexContentProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
  hubs: AnswerHub[];
}

export const AnswerIndexContent: React.FC<AnswerIndexContentProps> = ({
  brand,
  brandVariant = 'alderton',
  hubs,
}) => {
  const isAlderton = brandVariant === 'alderton';
  const indexUrl = `${brand.siteUrl}/answers/`;
  const indexArticleSchema = generateAnswerHubArticleSchema(brand, {
    title: 'Thematic Q&A Hubs & Statutory Answers',
    description: `Clear, structured answers to practical separation questions across ${brand.primaryServiceArea}, consolidated into 6 comprehensive hubs with verified England & Wales statutory benchmarks.`,
    url: indexUrl,
    section: 'Family Mediation Knowledge Library',
    datePublished: '2026-12-07T09:00:00+00:00',
    dateModified: SITE_LAST_MODIFIED_ISO,
    inGraph: true,
  });

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [indexArticleSchema],
          }),
        }}
      />
      <Breadcrumbs items={[{ label: 'Q&A Answer Hubs', href: '/answers/' }]} />

      <section className={`${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'} text-white py-14 lg:py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Family Mediation Knowledge Library
              </span>
              <span className="text-xs text-slate-300">
                · Published <time dateTime="2026-12-07T09:00:00+00:00">7 December 2026</time> · Updated{' '}
                <time dateTime={SITE_LAST_MODIFIED_ISO}>{SITE_LAST_MODIFIED_DISPLAY}</time>
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Thematic Q&amp;A Hubs &amp; Statutory Answers
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Clear, structured answers to practical separation questions across {brand.primaryServiceArea}, consolidated into 6 comprehensive hubs with verified England &amp; Wales statutory benchmarks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/answers/${hub.slug}/`}
                className="bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-amber-500 shadow-xs hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800 mb-3">
                    {hub.categoryName} ({hub.faqs.length} Q&amp;As)
                  </span>
                  <h2 className="text-lg font-serif font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                    {hub.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {hub.blufSummary}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-800">
                  <span>Explore 10 Verified Answers</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-950">
              England &amp; Wales Mediation Reference Table
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm text-slate-700">
                <thead className={`${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'} text-white text-xs uppercase`}>
                  <tr>
                    <th className="p-3.5">Thematic Hub</th>
                    <th className="p-3.5">Questions Answered</th>
                    <th className="p-3.5">Companion Interactive Tool</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {hubs.map((h, i) => (
                    <tr key={h.slug} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="p-3.5 font-bold text-slate-950">{h.categoryName}</td>
                      <td className="p-3.5">{h.faqs.length} structured Q&amp;As</td>
                      <td className="p-3.5">
                        <Link href={`/tools/${h.relatedToolSlug}/`} className="underline font-bold text-amber-800">
                          {h.relatedToolLabel}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600">
              Verified statutory resources:{' '}
              <a href="https://www.familymediationcouncil.org.uk/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-slate-900">
                Family Mediation Council
              </a>{' '}
              and{' '}
              <a href="https://www.gov.uk/guidance/family-mediation-voucher-scheme" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-slate-900">
                GOV.UK Voucher Scheme
              </a>.
            </p>
          </div>

          <div className="rounded-2xl p-5 bg-white border border-slate-200 flex items-start gap-3">
            <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Editorial Verification (Last verified: 14-11-2026):</strong> All hubs reflect current England &amp; Wales practice under Family Procedure Rules 2010 Part 3 (amended 29 April 2024). Information provided for general procedural guidance only and does not constitute legal advice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
