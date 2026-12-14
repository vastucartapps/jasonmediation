import React from 'react';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../config/brand';
import { SITE1_ANSWER_HUBS, AnswerIndexContent, SITE_LAST_MODIFIED_ISO } from '@mediation/core';

const PAGE_TITLE = 'UK Family Mediation Q&A Hubs | Alderton Mediation';
const PAGE_DESC =
  'Consolidated Q&A hubs on UK child arrangements, MIAM rules, £500 family mediation vouchers, and parenting plans from FMC-accredited mediators.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: {
    canonical: `${ALDERTON_BRAND.siteUrl}/answers/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${ALDERTON_BRAND.siteUrl}/answers/`,
    type: 'article',
    publishedTime: '2026-12-07T09:00:00+00:00',
    modifiedTime: SITE_LAST_MODIFIED_ISO,
    authors: [ALDERTON_BRAND.brandName],
    images: [
      {
        url: `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `UK Family Mediation Q&A Knowledge Hubs | ${ALDERTON_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function AnswersIndexPage() {
  return (
    <AnswerIndexContent
      brand={ALDERTON_BRAND}
      brandVariant="alderton"
      hubs={SITE1_ANSWER_HUBS}
    />
  );
}
