import React from 'react';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../config/brand';
import { Breadcrumbs, ToolsHubContent } from '@mediation/core';

const PAGE_TITLE = 'Free Mediation Tools & Calculators | Alderton Mediation';
const PAGE_DESC =
  'Free UK family mediation calculators: mediation cost vs court, home equity split, £500 voucher checker, CMS maintenance, and parenting schedule planner.';
const PAGE_URL = `${ALDERTON_BRAND.siteUrl}/tools/`;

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

export default function ToolsHubPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Calculators & Tools', href: '/tools/' }]} />
      <ToolsHubContent brand={ALDERTON_BRAND} brandVariant="alderton" />
    </>
  );
}
