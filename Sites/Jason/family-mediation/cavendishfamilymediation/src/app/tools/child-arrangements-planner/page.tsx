import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, ChildArrangementsPlanner } from '@mediation/core';

const PAGE_TITLE = 'Child Arrangements Planner | Cavendish Mediation';
const PAGE_DESC =
  'Visualise 14-day UK shared parenting rotas (2-2-3, 2-2-5-5, 7/7, 10/4), calculate annual overnight totals, and plan school handovers before mediation.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/child-arrangements-planner/`;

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

export default function ChildArrangementsPlannerPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="child-arrangements-planner"
      badge="Parenting Rota Designer"
      title="Child Arrangements & Shared Parenting Planner"
      heroIntro="Compare 2-2-3, 2-2-5-5, alternating weeks, and 10/4 care schedules across a 14-day fortnight cycle, calculate overnight splits, and copy a calm proposal for mediation."
      schemaName="Child Arrangements & Shared Parenting Planner"
      schemaDescription={PAGE_DESC}
    >
      <ChildArrangementsPlanner brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
