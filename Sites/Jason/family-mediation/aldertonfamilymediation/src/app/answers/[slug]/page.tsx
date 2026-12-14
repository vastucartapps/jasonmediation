import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../../config/brand';
import { SITE1_ANSWER_HUBS, AnswerHubView, SITE_LAST_MODIFIED_ISO } from '@mediation/core';

interface AnswerHubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SITE1_ANSWER_HUBS.map((hub) => ({
    slug: hub.slug,
  }));
}

export async function generateMetadata({ params }: AnswerHubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = SITE1_ANSWER_HUBS.find((h) => h.slug === slug);

  if (!hub) return { title: 'Answer Hub Not Found' };

  const canonicalUrl = `${ALDERTON_BRAND.siteUrl}/answers/${hub.slug}/`;
  const ogImageUrl = `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`;

  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: '2026-12-07T09:00:00+00:00',
      modifiedTime: SITE_LAST_MODIFIED_ISO,
      authors: [ALDERTON_BRAND.brandName],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: hub.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: hub.metaTitle,
      description: hub.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function AnswerHubPage({ params }: AnswerHubPageProps) {
  const { slug } = await params;
  const hub = SITE1_ANSWER_HUBS.find((h) => h.slug === slug);

  if (!hub) notFound();

  return (
    <AnswerHubView
      brand={ALDERTON_BRAND}
      brandVariant="alderton"
      hub={hub}
      allHubs={SITE1_ANSWER_HUBS}
    />
  );
}
