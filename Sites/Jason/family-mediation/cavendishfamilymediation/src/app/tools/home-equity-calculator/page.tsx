import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { Breadcrumbs, HomeEquityCalculator, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: `Family Home Equity Calculator | ${CAVENDISH_BRAND.brandName}`,
  description: 'Calculate net family home equity after mortgage redemption and selling fees. Explore division scenarios for divorce and separation financial settlements.',
  alternates: { canonical: `${CAVENDISH_BRAND.siteUrl}/tools/home-equity-calculator/` },
};

export default function HomeEquityPage() {
  const breadcrumbs = [
    { label: 'Services', href: '/services/' },
    { label: 'Home Equity Calculator', href: '/tools/home-equity-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(CAVENDISH_BRAND, {
    name: 'Family Home Equity Calculator',
    url: `${CAVENDISH_BRAND.siteUrl}/tools/home-equity-calculator/`,
    description: 'Calculate net property equity and explore division scenarios for divorce or separation financial settlements.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Financial Separation Tool
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Family Home Equity Calculator
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Calculate the true net equity in your family home by deducting mortgage balances and estate agent / conveyancing costs. Explore illustrative division percentages to prepare for financial mediation.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <HomeEquityCalculator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
      </section>
    </div>
  );
}
