import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../../config/brand';
import {
  SITE2_COUNTIES,
  CORE_SERVICES,
  SITE2_BLOG_POSTS,
  SITE2_ANSWER_HUBS,
  Breadcrumbs,
} from '@mediation/core';

export const metadata: Metadata = {
  title: `Site Directory & Sitemap | ${CAVENDISH_BRAND.shortName}`,
  description:
    'Complete directory of all family mediation services, regional practices, local court information, and separation guides across the South East.',
  alternates: {
    canonical: `${CAVENDISH_BRAND.siteUrl}/sitemap/`,
  },
  openGraph: {
    title: `Site Directory & Sitemap | ${CAVENDISH_BRAND.shortName}`,
    description:
      'Complete directory of all family mediation services, regional practices, local court information, and separation guides across the South East.',
    url: `${CAVENDISH_BRAND.siteUrl}/sitemap/`,
    type: 'website',
    images: [
      {
        url: `${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `Site Directory & Sitemap | ${CAVENDISH_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Site Directory & Sitemap | ${CAVENDISH_BRAND.shortName}`,
    description:
      'Complete directory of all family mediation services, regional practices, local court information, and separation guides across the South East.',
    images: [`${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function SitemapPage() {
  const breadcrumbs = [{ label: 'Site Directory', href: '/sitemap/' }];

  return (
    <div className="w-full bg-[#FAF9F5]">
      <Breadcrumbs items={breadcrumbs} />

      <section className="py-14 bg-emerald-950 text-white border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
            Practice Directory & Site Hierarchy
          </h1>
          <p className="text-emerald-100 text-sm max-w-2xl">
            A comprehensive, transparent index of all services, regional practice centres, local court guides, and separation resources.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Core Pages */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">
              Core Practice Pages
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
              <Link href="/" className="text-emerald-800 hover:underline">
                Home
              </Link>
              <Link href="/services/" className="text-emerald-800 hover:underline">
                All Mediation Services
              </Link>
              <Link href="/locations/" className="text-emerald-800 hover:underline">
                Regional Locations Directory
              </Link>
              <Link href="/blog/" className="text-emerald-800 hover:underline">
                Family Law & Mediation Guides
              </Link>
              <Link href="/about/" className="text-emerald-800 hover:underline">
                About FMC Practice
              </Link>
              <Link href="/contact/" className="text-emerald-800 hover:underline">
                Book Consultation & Contact
              </Link>
              <Link href="/privacy/" className="text-emerald-800 hover:underline">
                Privacy & Confidentiality
              </Link>
              <Link href="/terms/" className="text-emerald-800 hover:underline">
                Terms of Engagement
              </Link>
            </div>
          </div>

          {/* Service Practices */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">
              Core Mediation Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              {CORE_SERVICES.map((s) => (
                <div key={s.slug} className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                  <Link href={`/services/${s.slug}/`} className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                    {s.title}
                  </Link>
                  <p className="text-xs text-stone-600 leading-relaxed">{s.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Tools */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">
              Interactive Dispute &amp; Settlement Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/mediation-cost-calculator/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Mediation vs Court Cost Calculator
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Interactive fee comparison modeling private FMCA mediation costs against contested court litigation, factoring in the £500 MoJ voucher scheme.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/home-equity-calculator/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Family Home Equity Split Calculator
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Calculate net property equity after mortgage redemption and legal conveyancing, and explore separation division scenarios.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/voucher-scheme-calculator/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  £500 Family Mediation Voucher Scheme Checker
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  60-second diagnostic assessing statutory eligibility for the non-means-tested £500 Ministry of Justice child mediation grant.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/child-arrangements-planner/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Child Arrangements &amp; Shared Parenting Planner
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Visualise 14-day term-time schedules (2-2-3, 2-2-5-5, 7/7, 10/4) and annual overnight care counts.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/financial-settlement-calculator/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Divorce Financial Settlement Scenario Tool
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Explore illustrative Section 25 MCA property, savings, debt, and pension division scenarios.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/child-maintenance-estimator/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  UK Child Maintenance Estimator (CMS)
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Calculate indicative weekly and monthly CMS maintenance benchmarks including shared-care overnight deductions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/preparation-checklist/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Mediation Preparation Checklist Generator
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Generate a tailored document checklist covering ID, school timetables, Form E disclosure, and pension CEVs.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Link href="/tools/communication-assistant/" className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                  Co-Parenting Communication Assistant (BIFF)
                </Link>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Client-side Brief, Informative, Friendly, and Firm message helper for de-escalating co-parenting friction.
                </p>
              </div>
            </div>
          </div>

          {/* Thematic Q&A Knowledge Hubs */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">
              <Link href="/answers/" className="hover:text-emerald-800 transition">
                Thematic Q&amp;A Knowledge Hubs (1,000 Answer Library Index)
              </Link>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SITE2_ANSWER_HUBS.map((hub) => (
                <div key={hub.slug} className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                  <Link href={`/answers/${hub.slug}/`} className="font-bold text-stone-900 hover:text-emerald-800 block mb-1">
                    {hub.title}
                  </Link>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {hub.categoryName} &bull; {hub.faqs.length} verified questions
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Location Practices & Services */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">
              Local Family Mediation Practices by County (48 Community Services)
            </h2>
            <div className="space-y-8">
              {SITE2_COUNTIES.map((county) => (
                <div key={county.slug} className="bg-stone-50 rounded-2xl p-6 border border-stone-200">
                  <h3 className="text-lg font-serif font-bold text-stone-900 mb-4">
                    <Link
                      href={`/locations/${county.slug}/`}
                      className="hover:text-emerald-800 transition"
                    >
                      {county.name} County Overview &rarr;
                    </Link>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {county.towns.map((town) => (
                      <div key={town.slug} className="bg-white rounded-xl p-4 border border-stone-200">
                        <Link
                          href={`/locations/${county.slug}/${town.slug}/`}
                          className="font-bold text-stone-900 hover:text-emerald-800 block mb-2 text-sm"
                        >
                          Family Mediation {town.name} &rarr;
                        </Link>
                        <div className="text-[11px] font-bold text-stone-700 mb-3">
                          Regional Justice Reference: {town.designatedCourt.name}
                        </div>
                        <ul className="space-y-1.5 text-xs text-stone-800 font-semibold">
                          {CORE_SERVICES.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/locations/${county.slug}/${town.slug}/${s.slug}/`}
                                className="hover:text-emerald-800 hover:underline"
                              >
                                • {s.navLabel} in {town.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Blog Articles */}
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-950 mb-4 border-b border-stone-200 pb-2">
              Family Law & Separation Blog Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              {SITE2_BLOG_POSTS.map((g) => (
                <div key={g.slug} className="p-4 rounded-xl bg-stone-50 border-2 border-stone-200">
                  <Link href={`/blog/${g.slug}/`} className="font-bold text-stone-950 hover:text-emerald-800 block mb-1">
                    {g.title} &rarr;
                  </Link>
                  <p className="text-xs text-stone-800 font-medium leading-relaxed">{g.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
