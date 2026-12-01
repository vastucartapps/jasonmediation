import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, VoucherEligibilityDiagnostic } from '@mediation/core';

const PAGE_TITLE = '£500 Mediation Voucher Checker | Cavendish Mediation';
const PAGE_DESC =
  'Check if your child dispute qualifies for the £500 Ministry of Justice Family Mediation Voucher Scheme in our instant 60-second eligibility diagnostic.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/voucher-scheme-calculator/`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    type: 'website',
    images: [{ url: `${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`, width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function VoucherCheckerPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="voucher-scheme-calculator"
      badge="Government Grant Checker"
      title="£500 Family Mediation Voucher Checker"
      heroIntro="Find out in 60 seconds whether your family dispute qualifies for the non-means-tested £500 government contribution toward joint mediation sessions under the Ministry of Justice scheme."
      schemaName="£500 Family Mediation Voucher Eligibility Diagnostic"
      schemaDescription={PAGE_DESC}
    >
      <VoucherEligibilityDiagnostic brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
