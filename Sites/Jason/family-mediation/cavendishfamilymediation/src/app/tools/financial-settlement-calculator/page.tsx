import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, FinancialSettlementCalculator } from '@mediation/core';

const PAGE_TITLE = 'Financial Settlement Tool | Cavendish Mediation';
const PAGE_DESC =
  'Organise family home equity, savings, pension CEVs, and debts to explore illustrative Section 25 divorce financial settlement scenarios before mediation.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/financial-settlement-calculator/`;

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

export default function FinancialSettlementPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="financial-settlement-calculator"
      badge="Section 25 Financial Modeler"
      title="Divorce Financial Settlement Scenario Tool"
      heroIntro="Build a clear matrimonial balance sheet covering property equity, ISAs, pension CEVs, and debts to explore illustrative equal-split or pension-offsetting options in private."
      schemaName="Divorce Financial Settlement Scenario Tool"
      schemaDescription={PAGE_DESC}
    >
      <FinancialSettlementCalculator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
