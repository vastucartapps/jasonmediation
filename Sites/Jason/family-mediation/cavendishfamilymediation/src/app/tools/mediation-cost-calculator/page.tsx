import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { Breadcrumbs, MediationCalculator, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: `Mediation vs Court Cost Tool | ${CAVENDISH_BRAND.brandName}`,
  description: 'Calculate family mediation fees vs contested court litigation costs in England. Estimate your savings with the £500 MoJ mediation voucher scheme.',
  alternates: { canonical: `${CAVENDISH_BRAND.siteUrl}/tools/mediation-cost-calculator/` },
};

export default function CostCalculatorPage() {
  const breadcrumbs = [
    { label: 'Services', href: '/services/' },
    { label: 'Mediation Cost Calculator', href: '/tools/mediation-cost-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(CAVENDISH_BRAND, {
    name: 'Mediation vs Court Cost Calculator',
    url: `${CAVENDISH_BRAND.siteUrl}/tools/mediation-cost-calculator/`,
    description: 'Calculate and compare family mediation costs against contested court litigation with MoJ voucher deductions.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Interactive Dispute Budgeting
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Mediation vs Court Cost Calculator
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Model your family dispute resolution costs calmly and transparently. Compare private FMCA mediation session fees against contested court litigation, factoring in the Ministry of Justice £500 voucher grant.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <MediationCalculator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
      </section>
    </div>
  );
}
