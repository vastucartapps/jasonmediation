import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import { ToolPageShell, BiffCommunicationAssistant } from '@mediation/core';

const PAGE_TITLE = 'Co-Parenting BIFF Assistant | Cavendish Mediation';
const PAGE_DESC =
  'Turn tense co-parenting texts or emails into Brief, Informative, Friendly, and Firm (BIFF) messages cleanly in your browser with zero data saved.';
const PAGE_URL = `${CAVENDISH_BRAND.siteUrl}/tools/communication-assistant/`;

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

export default function CommunicationAssistantPage() {
  return (
    <ToolPageShell
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      slug="communication-assistant"
      badge="Conflict De-Escalation"
      title="Co-Parenting Communication Assistant (BIFF)"
      heroIntro="Draft calm, neutral co-parenting messages around school pickups, holidays, and shared expenses using the Brief, Informative, Friendly, and Firm (BIFF) model."
      schemaName="Co-Parenting Communication Assistant (BIFF)"
      schemaDescription={PAGE_DESC}
    >
      <BiffCommunicationAssistant brand={CAVENDISH_BRAND} brandVariant="cavendish" />
    </ToolPageShell>
  );
}
