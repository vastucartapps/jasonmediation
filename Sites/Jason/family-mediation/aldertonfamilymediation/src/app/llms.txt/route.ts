import { NextResponse } from 'next/server';
import { ALDERTON_BRAND } from '../../config/brand';
import { SITE1_COUNTIES, SITE1_BLOG_POSTS, generateLlmsTxt } from '@mediation/core';

export const dynamic = 'force-static';

export async function GET() {
  const content = generateLlmsTxt({
    brand: ALDERTON_BRAND,
    counties: SITE1_COUNTIES,
    blogPosts: SITE1_BLOG_POSTS,
    lastReviewedDate: '14-11-2026',
  });

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
