import React from 'react';
import Link from 'next/link';
import { BrandConfig, FAQItem } from '../../types';
import { FAQSection } from '../FAQSection';
import { generateFAQSchema } from '../../seo/schema';
import { ArrowRightIcon, ShieldCheckIcon, ScalesOfJusticeIcon } from '../Icons';

export interface WorkedScenario {
  title: string;
  situation: string;
  inputsUsed: string;
  illustrativeOutcome: string;
}

export interface ToolSourceLink {
  label: string;
  url: string;
}

export interface ToolGuideContent {
  slug: string;
  shortTitle: string;
  guideHeading: string;
  guideParagraphs: string[];
  keyTakeaways: string[];
  scenariosHeading: string;
  scenarios: WorkedScenario[];
  sources: ToolSourceLink[];
  faqs: FAQItem[];
  relatedTools: { slug: string; label: string; summary: string }[];
}

interface ToolGuideSectionProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
  content: ToolGuideContent;
}

export const ToolGuideSection: React.FC<ToolGuideSectionProps> = ({
  brand,
  brandVariant = 'alderton',
  content,
}) => {
  const isAlderton = brandVariant === 'alderton';
  const faqSchema = generateFAQSchema(
    content.faqs,
    `${brand.siteUrl}/tools/${content.slug}/`,
    false
  );

  return (
    <div className="bg-slate-50 border-t border-slate-200">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Practical Guide & Statutory Rationale */}
      <section className="py-14 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
            <ScalesOfJusticeIcon className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Practical Guidance &amp; Calculation Methodology</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
            {content.guideHeading}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {content.guideParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-lg font-serif font-bold text-slate-950">
            Key Principles for {brand.primaryServiceArea} Families
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
            {content.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="font-bold text-amber-700">0{idx + 1}.</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 Worked Case Scenarios Table (Satisfies GEO Tabular Requirement & Worked Examples) */}
        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-serif font-bold text-slate-950">
            {content.scenariosHeading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            The worked examples below illustrate how separated parents and divorcing couples across England and Wales apply these figures in practice prior to joint mediation.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm text-slate-700 border-collapse">
              <thead className={`${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'} text-white text-xs uppercase tracking-wider`}>
                <tr>
                  <th className="p-4">Case Scenario</th>
                  <th className="p-4">Family Context</th>
                  <th className="p-4">Variables Modeled</th>
                  <th className="p-4">Illustrative Mediation Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {content.scenarios.map((sc, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                    <td className="p-4 font-bold text-slate-950 align-top">{sc.title}</td>
                    <td className="p-4 align-top leading-relaxed">{sc.situation}</td>
                    <td className="p-4 align-top font-medium text-slate-800">{sc.inputsUsed}</td>
                    <td className="p-4 align-top font-semibold text-emerald-800">{sc.illustrativeOutcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Authoritative UK Statutory Sources */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h3 className="text-base font-serif font-bold text-slate-950">
            Verified Statutory &amp; Government Reference Sources
          </h3>
          <p className="text-xs text-slate-600">
            This interactive calculator aligns with official England and Wales family justice guidance:
          </p>
          <div className="flex flex-wrap gap-3">
            {content.sources.map((src, idx) => (
              <a
                key={idx}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 text-xs font-bold text-slate-800 hover:text-amber-800 transition"
              >
                <span>{src.label}</span>
                <ArrowRightIcon className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Related Tools Spiderweb Links */}
        <div className="space-y-4 pt-2">
          <h3 className="text-lg font-serif font-bold text-slate-950">
            Related Family Mediation Tools &amp; Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {content.relatedTools.map((rt) => (
              <Link
                key={rt.slug}
                href={`/tools/${rt.slug}/`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-500 shadow-xs transition flex flex-col justify-between group"
              >
                <div>
                  <div className="text-sm font-serif font-bold text-slate-950 group-hover:text-amber-700 mb-1.5">
                    {rt.label}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{rt.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                  <span>Open Calculator</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
            <Link href="/tools/" className="text-slate-700 hover:text-amber-700 underline">
              View All Interactive Tools &rarr;
            </Link>
            <Link href="/services/miam-assessment/" className="text-slate-700 hover:text-amber-700 underline">
              MIAM Assessment Guidance &rarr;
            </Link>
            <Link href="/contact/" className="text-slate-700 hover:text-amber-700 underline">
              Connect With an Independent FMCA Mediator &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded FAQs */}
      <FAQSection
        title={`Frequently Asked Questions: ${content.shortTitle}`}
        subtitle="Clear, practical answers aligned with England and Wales family mediation procedure."
        faqs={content.faqs}
      />

      {/* Mandatory Statutory Disclaimer */}
      <section className="py-8 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl p-5 bg-slate-50 border border-slate-200 flex items-start gap-3">
            <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Data Verification &amp; Statutory Disclaimer:</strong> Last verified &amp; updated: 14-11-2026. Figures and workflows reflect Ministry of Justice Family Mediation Voucher Scheme guidelines, Family Mediation Council (FMC) standards, and Family Procedure Rules 2010, Part 3 (as amended 29 April 2024). All calculations execute strictly inside your web browser; zero financial or personal data is retained or stored. This tool provides illustrative planning guidance only and does not constitute formal legal or financial advice. {brand.brandName} connects clients with independent FMCA-accredited mediators. Independent legal advice from a family solicitor is recommended before converting mediation proposals into a court Consent Order.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
