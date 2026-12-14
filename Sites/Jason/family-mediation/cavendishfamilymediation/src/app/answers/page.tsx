import React from 'react';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../config/brand';
import { SITE2_ANSWER_HUBS, AnswerIndexContent, SITE_LAST_MODIFIED_ISO } from '@mediation/core';

const PAGE_TITLE = 'UK Family Mediation Q&A Hubs | Cavendish Mediation';
const PAGE_DESC =
  'Authoritative Q&A hubs on UK divorce finances, Consent Orders, Form E disclosure, MIAM rules, and FMCA mediation connecting services in South East.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: {
    canonical: `${CAVENDISH_BRAND.siteUrl}/answers/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${CAVENDISH_BRAND.siteUrl}/answers/`,
    type: 'article',
    publishedTime: '2026-12-07T09:00:00+00:00',
    modifiedTime: SITE_LAST_MODIFIED_ISO,
    authors: [CAVENDISH_BRAND.brandName],
    images: [
      {
        url: `${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `UK Family Mediation Q&A Knowledge Hubs | ${CAVENDISH_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function AnswersIndexPage() {
  return (
    <AnswerIndexContent
      brand={CAVENDISH_BRAND}
      brandVariant="cavendish"
      hubs={SITE2_ANSWER_HUBS}
    />
  );
}
