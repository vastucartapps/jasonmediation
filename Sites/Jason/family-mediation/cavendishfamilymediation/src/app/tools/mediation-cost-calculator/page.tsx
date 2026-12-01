import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, MediationCalculator } from '@mediation/core';

const PAGE_TITLE = 'Mediation vs Court Cost Tool | Cavendish Mediation';
const PAGE_DESC =
  'Calculate family mediation fees vs contested court litigation costs in England and Wales. Estimate net costs with the £500 MoJ mediation voucher grant.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/mediation-cost-calculator/`;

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

export default function CostCalculatorPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="mediation-cost-calculator"
      badge="Interactive Dispute Budgeting"
      title="Mediation vs Court Cost Calculator"
      heroIntro="Model your family dispute resolution costs transparently. Compare private FMCA mediation session fees against contested court litigation, factoring in the Ministry of Justice £500 voucher grant for eligible child cases."
      schemaName="Mediation vs Court Cost Calculator"
      schemaDescription={PAGE_DESC}
    >
      <MediationCalculator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
