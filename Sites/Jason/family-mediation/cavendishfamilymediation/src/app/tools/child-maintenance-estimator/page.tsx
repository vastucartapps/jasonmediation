import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, ChildMaintenanceEstimator } from '@mediation/core';

const PAGE_TITLE = 'Child Maintenance Estimator | Cavendish Mediation';
const PAGE_DESC =
  'Estimate weekly and monthly UK child maintenance benchmarks using DWP CMS income percentages and shared-care overnight reduction tiers for mediation.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/child-maintenance-estimator/`;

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

export default function ChildMaintenanceEstimatorPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="child-maintenance-estimator"
      badge="DWP CMS Formula Benchmark"
      title="UK Child Maintenance Estimator (CMS Formula)"
      heroIntro="Explore indicative weekly and monthly child maintenance tiers based on Child Maintenance Service (CMS) gross income bands and annual overnight care counts."
      schemaName="UK Child Maintenance Estimator (CMS Formula)"
      schemaDescription={PAGE_DESC}
    >
      <ChildMaintenanceEstimator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
