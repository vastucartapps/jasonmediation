import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, PreparationChecklistGenerator } from '@mediation/core';

const PAGE_TITLE = 'Mediation Prep Checklist | Cavendish Mediation';
const PAGE_DESC =
  'Generate a personalised document checklist for your MIAM assessment and joint mediation sessions, covering ID, school schedules, Form E, and pensions.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/preparation-checklist/`;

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

export default function PreparationChecklistPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="preparation-checklist"
      badge="Appointment Readiness"
      title="Mediation Preparation Checklist Generator"
      heroIntro="Select your dispute areas to generate a tailored document checklist covering photo ID, parenting timetables, mortgage redemption statements, and pension CEVs."
      schemaName="Mediation Preparation Checklist Generator"
      schemaDescription={PAGE_DESC}
    >
      <PreparationChecklistGenerator brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
