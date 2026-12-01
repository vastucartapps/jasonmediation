import React from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ArrowRightIcon, ShieldCheckIcon, ScalesOfJusticeIcon } from '../Icons';

interface ToolsHubContentProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

const TOOLS_CATALOG = [
  {
    slug: 'mediation-cost-calculator',
    badge: 'Fee Benchmark',
    title: 'Mediation vs Court Cost Calculator',
    summary: 'Estimate MIAM and joint session fees against contested court litigation costs, factoring in the £500 MoJ voucher for child disputes.',
  },
  {
    slug: 'home-equity-calculator',
    badge: 'Property & Mortgage',
    title: 'Family Home Equity Calculator',
    summary: 'Calculate net divisible equity after mortgage redemption, secured charges, estate agent commission, and conveyancing fees.',
  },
  {
    slug: 'voucher-scheme-calculator',
    badge: 'MoJ £500 Grant',
    title: '£500 Family Mediation Voucher Checker',
    summary: '60-second eligibility diagnostic for the non-means-tested £500 Ministry of Justice child mediation contribution.',
  },
  {
    slug: 'child-arrangements-planner',
    badge: 'Parenting Rota',
    title: 'Child Arrangements & Shared Parenting Planner',
    summary: 'Visualise 14-day term-time schedules (2-2-3, 2-2-5-5, 7/7, 10/4), annual overnight totals, and handover points.',
  },
  {
    slug: 'financial-settlement-calculator',
    badge: 'Section 25 MCA',
    title: 'Divorce Financial Settlement Scenario Tool',
    summary: 'Organise home equity, savings, pension CEVs, and debts to explore equal division or pension offsetting models.',
  },
  {
    slug: 'child-maintenance-estimator',
    badge: 'CMS Formula',
    title: 'UK Child Maintenance Estimator (CMS)',
    summary: 'Explore indicative weekly and monthly child maintenance tiers using standard DWP CMS rates and shared-care overnight bands.',
  },
  {
    slug: 'preparation-checklist',
    badge: 'Session Readiness',
    title: 'Mediation Preparation Checklist Generator',
    summary: 'Generate a tailored document checklist covering ID, parenting timetables, Form E disclosure, and pension valuations.',
  },
  {
    slug: 'communication-assistant',
    badge: 'Conflict De-Escalation',
    title: 'Co-Parenting Communication Assistant (BIFF)',
    summary: 'Reframe tense co-parenting texts into Brief, Informative, Friendly, and Firm messages processed locally in your browser.',
  },
];

export const ToolsHubContent: React.FC<ToolsHubContentProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  return (
    <div className="w-full bg-white">
      <section className={`text-white py-14 lg:py-20 ${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Free Interactive Separation Toolkit
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Family Mediation Calculators &amp; Planning Tools
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Practical, confidential client-side utilities helping families across {brand.primaryServiceArea} prepare realistic budgets, parenting schedules, and financial disclosure ahead of mediation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOOLS_CATALOG.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}/`}
                className="bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-amber-500 shadow-xs hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800 mb-3">
                    {tool.badge}
                  </span>
                  <h2 className="text-lg font-serif font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                    {tool.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {tool.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                  <span>Open Tool</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Summary Benchmark Table (GEO) */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <ScalesOfJusticeIcon className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Tool Comparison &amp; Statutory Basis</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slate-950">
              Which Planning Tool Should You Use First?
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm text-slate-700">
                <thead className={`${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'} text-white text-xs uppercase`}>
                  <tr>
                    <th className="p-3.5">Separation Situation</th>
                    <th className="p-3.5">Recommended Starting Tool</th>
                    <th className="p-3.5">Statutory Framework</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-950">Checking budgets &amp; government grant</td>
                    <td className="p-3.5">Cost Calculator &amp; £500 Voucher Checker</td>
                    <td className="p-3.5">MoJ Voucher Scheme / FPR Part 3</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="p-3.5 font-bold text-slate-950">Agreeing school nights &amp; holidays</td>
                    <td className="p-3.5">Child Arrangements Planner &amp; BIFF Helper</td>
                    <td className="p-3.5">Children Act 1989 Section 8</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-950">Dividing home equity &amp; pensions</td>
                    <td className="p-3.5">Home Equity &amp; Financial Settlement Tools</td>
                    <td className="p-3.5">Matrimonial Causes Act 1973 s.25</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600">
              Official reference resources:{' '}
              <a href="https://www.gov.uk/looking-after-children-divorce" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-slate-900">
                GOV.UK Making Child Arrangements
              </a>{' '}
              and{' '}
              <a href="https://www.familymediationcouncil.org.uk/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-slate-900">
                Family Mediation Council
              </a>.
            </p>
          </div>

          <div className="rounded-2xl p-5 bg-white border border-slate-200 flex items-start gap-3">
            <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Data Verification &amp; Privacy Notice:</strong> Last verified &amp; updated: 14-11-2026. All tools run locally in your browser with zero user data storage. {brand.brandName} operates as an introductory platform connecting clients with independent FMCA-accredited mediators and does not provide legal or financial advice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
