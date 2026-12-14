import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../../config/brand';
import {
  SITE2_BLOG_POSTS,
  SITE2_COUNTIES,
  CORE_SERVICES,
  ArticleView,
  generateArticleSchema,
  generateFAQSchema,
  generateDefinedTermSetSchema,
  toIsoDateString,
  SITE_LAST_MODIFIED_ISO,
} from '@mediation/core';

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SITE2_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = SITE2_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return { title: 'Article Not Found' };

  const postImageUrl = post.images?.[0]?.url || post.image || '/images/hero-mediation.webp';
  const fullImageUrl = `${CAVENDISH_BRAND.siteUrl}${postImageUrl.startsWith('/') ? postImageUrl : `/${postImageUrl}`}`;
  const canonicalUrl = `${CAVENDISH_BRAND.siteUrl}/blog/${post.slug}/`;

  const rawDesc = post.metaDescription || post.summary;
  const pageDesc = rawDesc.length > 155 ? `${rawDesc.slice(0, 152).trim()}...` : rawDesc;

  return {
    title: post.metaTitle || post.title.slice(0, 55),
    description: pageDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [
      post.targetKeyword,
      'family mediation South East',
      'FMC accredited mediator',
      'financial remedy mediation',
    ],
    openGraph: {
      title: post.metaTitle || post.title.slice(0, 55),
      description: pageDesc,
      url: canonicalUrl,
      type: 'article',
      publishedTime: toIsoDateString(post.publishedDate),
      modifiedTime: SITE_LAST_MODIFIED_ISO,
      authors: [CAVENDISH_BRAND.brandName],
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: post.images?.[0]?.alt || post.imageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title.slice(0, 55),
      description: post.metaDescription || post.summary.slice(0, 155),
      images: [fullImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = SITE2_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = generateArticleSchema(CAVENDISH_BRAND, post);
  const pageUrl = `${CAVENDISH_BRAND.siteUrl}/blog/${post.slug}/`;
  const faqSchema = generateFAQSchema(post.faqs, pageUrl, true);
  const glossarySchema = generateDefinedTermSetSchema(CAVENDISH_BRAND.siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              articleSchema,
              glossarySchema,
              ...(faqSchema ? [faqSchema] : []),
            ],
          }),
        }}
      />
      <ArticleView
        brand={CAVENDISH_BRAND}
        post={post}
        allPosts={SITE2_BLOG_POSTS}
        counties={SITE2_COUNTIES}
        services={CORE_SERVICES}
        brandVariant="cavendish"
      />
    </>
  );
}
