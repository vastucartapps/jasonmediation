import { NextResponse } from 'next/server';
import { CAVENDISH_BRAND } from '../../config/brand';
import { SITE2_COUNTIES, SITE2_BLOG_POSTS, generateLlmsTxt } from '@mediation/core';

export const dynamic = 'force-static';

export async function GET() {
  const content = generateLlmsTxt({
    brand: CAVENDISH_BRAND,
    counties: SITE2_COUNTIES,
    blogPosts: SITE2_BLOG_POSTS,
    lastReviewedDate: '14-11-2026',
  });

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
