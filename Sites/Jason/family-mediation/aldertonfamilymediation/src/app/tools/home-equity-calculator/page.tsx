import React from 'react';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../../config/brand';
import { ToolPageShell, HomeEquityCalculator } from '@mediation/core';

const PAGE_TITLE = 'Family Home Equity Calculator | Alderton Mediation';
const PAGE_DESC =
  'Calculate net family home equity after mortgage redemption and selling fees. Explore division scenarios for divorce and separation financial settlements.';
const PAGE_URL = `${ALDERTON_BRAND.siteUrl}/tools/home-equity-calculator/`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    type: 'website',
    images: [{ url: `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`, width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function HomeEquityPage() {
  return (
    <ToolPageShell
      brand={ALDERTON_BRAND}
      brandVariant="alderton"
      slug="home-equity-calculator"
      badge="Financial Separation Tool"
      title="Family Home Equity Calculator"
      heroIntro="Calculate net equity in your family home by deducting mortgage balances and estate agent or conveyancing costs. Explore illustrative division percentages to prepare calmly for financial mediation."
      schemaName="Family Home Equity Calculator"
      schemaDescription={PAGE_DESC}
    >
      <HomeEquityCalculator brand={ALDERTON_BRAND} brandVariant="alderton" />
    </ToolPageShell>
  );
}
