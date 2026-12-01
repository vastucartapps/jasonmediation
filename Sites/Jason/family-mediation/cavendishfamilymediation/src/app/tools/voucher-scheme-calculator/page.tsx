import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { Breadcrumbs, VoucherEligibilityDiagnostic, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: `£500 Voucher Scheme Checker | ${CAVENDISH_BRAND.brandName}`,
  description: 'Check if you qualify for the non-means-tested £500 Ministry of Justice Family Mediation Voucher Scheme with our instant 60-second diagnostic.',
  alternates: { canonical: `${CAVENDISH_BRAND.siteUrl}/tools/voucher-scheme-calculator/` },
};

export default function VoucherCheckerPage() {
  const breadcrumbs = [
    { label: 'Services', href: '/services/' },
    { label: 'Voucher Scheme Checker', href: '/tools/voucher-scheme-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(CAVENDISH_BRAND, {
    name: '£500 Family Mediation Voucher Eligibility Diagnostic',
    url: `${CAVENDISH_BRAND.siteUrl}/tools/voucher-scheme-calculator/`,
    description: 'Evaluate eligibility for the Ministry of Justice non-means-tested £500 mediation voucher grant.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Government Grant Checker
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              £500 Family Mediation Voucher Checker
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Find out in 60 seconds whether your family dispute qualifies for the non-means-tested £500 government contribution towards mediation costs under the Ministry of Justice scheme.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <VoucherEligibilityDiagnostic brand={CAVENDISH_BRAND} brandVariant="cavendish" />
      </section>
    </div>
  );
}
