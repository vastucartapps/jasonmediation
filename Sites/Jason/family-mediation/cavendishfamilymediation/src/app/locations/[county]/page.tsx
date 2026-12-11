import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CAVENDISH_BRAND } from '../../../config/brand';
import {
  SITE2_COUNTIES,
  Breadcrumbs,
  MapPinLocationIcon,
  CourtBuildingIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneCallIcon,
} from '@mediation/core';

interface CountyPageProps {
  params: Promise<{
    county: string;
  }>;
}

export async function generateStaticParams() {
  return SITE2_COUNTIES.map((county) => ({
    county: county.slug,
  }));
}

function buildCountyTitle(countyName: string): string {
  const brand = CAVENDISH_BRAND.brandName;
  const short = CAVENDISH_BRAND.shortName;
  const token = CAVENDISH_BRAND.brandName.split(' ')[0];
  const candidates = [
    `Family Mediation in ${countyName} | ${brand}`,
    `${countyName} Family Mediation & MIAM | ${short}`,
    `Family Mediation in ${countyName} | ${short}`,
    `${countyName} Family Mediation | ${brand}`,
    `Family Mediation in ${countyName} | ${token}`,
  ];
  const valid = candidates.find((t) => t.length >= 45 && t.length <= 60);
  return valid || `Family Mediation in ${countyName} | ${short}`.slice(0, 60);
}

function buildCountyDescription(countyName: string): string {
  return `Accredited family mediation services across ${countyName}. Experienced FMCA mediators for child arrangements, finances, and fast MIAM sign-offs.`;
}

export async function generateMetadata({ params }: CountyPageProps): Promise<Metadata> {
  const { county: countySlug } = await params;
  const county = SITE2_COUNTIES.find((c) => c.slug === countySlug);
  if (!county) return {};

  const title = buildCountyTitle(county.name);
  const description = buildCountyDescription(county.name);
  const url = `${CAVENDISH_BRAND.siteUrl}/locations/${county.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [
        {
          url: `${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`,
          width: 1200,
          height: 630,
          alt: `Family Mediation ${county.name} | ${CAVENDISH_BRAND.brandName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${CAVENDISH_BRAND.siteUrl}/images/hero-mediation.webp`],
    },
  };
}

export default async function CountyIndexPage({ params }: CountyPageProps) {
  const { county: countySlug } = await params;
  const county = SITE2_COUNTIES.find((c) => c.slug === countySlug);
  if (!county) notFound();

  const breadcrumbs = [
    { label: 'Regional Locations', href: '/locations/' },
    { label: county.name, href: `/locations/${county.slug}/` },
  ];

  const countyJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: CAVENDISH_BRAND.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Regional Locations',
            item: `${CAVENDISH_BRAND.siteUrl}/locations/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: county.name,
            item: `${CAVENDISH_BRAND.siteUrl}/locations/${county.slug}/`,
          },
        ],
      },
      {
        '@type': 'Service',
        name: `Family Mediation & MIAM Services in ${county.name}`,
        serviceType: 'Family Mediation',
        provider: {
          '@type': 'Organization',
          name: CAVENDISH_BRAND.brandName,
          url: CAVENDISH_BRAND.siteUrl,
          telephone: CAVENDISH_BRAND.phone,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: county.name,
        },
        description: buildCountyDescription(county.name),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How do I book a MIAM assessment in ${county.name}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `You can schedule an individual Mediation Information & Assessment Meeting (MIAM) online or by phone. We offer secure online video sessions across ${county.name} with urgent appointments available within 24 to 48 hours.`,
            },
          },
          {
            '@type': 'Question',
            name: `Are connected mediators accredited by the Family Mediation Council in ${county.name}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. All individual mediators connected through our service hold full Family Mediation Council Accreditation (FMCA) and are authorized to sign court documentation including Form C100 and Form A.`,
            },
          },
          {
            '@type': 'Question',
            name: `Can separating parents in ${county.name} claim the MoJ £500 voucher?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Disputes involving child arrangements qualify for the £500 Ministry of Justice Family Mediation Voucher Scheme contribution applied directly toward joint mediation sessions.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(countyJsonLd) }}
      />
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="bg-emerald-950 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              County Mediation Centre - {county.region}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Family Mediation &amp; MIAM Services in {county.name}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {county.description} We connect separating parents and divorcing couples with accredited FMCA mediators for constructive child arrangements, property equity division, and urgent court-required MIAM certification.
            </p>
          </div>
        </div>
      </section>

      {/* Towns Section */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-2">
              Town Practice Centres in {county.name}
            </h2>
            <p className="text-sm text-slate-600">
              Select your local town below for designated Family Court details, catchment areas, and fast-track appointment booking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {county.towns.map((town) => (
              <div
                key={town.slug}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-emerald-600 hover:shadow-md transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPinLocationIcon className="w-5 h-5 text-emerald-600 shrink-0" />
                    <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-emerald-700 transition">
                      {town.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {town.localContext}
                  </p>
                  <div className="bg-slate-50 rounded-xl p-3 mb-4 text-xs space-y-1 border border-slate-100">
                    <div className="font-bold text-slate-800 flex items-center gap-1.5">
                      <CourtBuildingIcon className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{town.designatedCourt.name}</span>
                    </div>
                    <p className="text-slate-500 pl-5">
                      {town.designatedCourt.address}, {town.designatedCourt.postcode}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    href={`/locations/${county.slug}/${town.slug}/`}
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition"
                  >
                    <span>View {town.name} Mediation Centre</span>
                    <ArrowRightIcon className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage & HMCTS Court Benchmarks Table */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-2">
              {county.name} Statutory Court &amp; Mediation Benchmarks
            </h2>
            <p className="text-sm text-slate-600">
              Statutory comparison of family dispute resolution versus contested family court litigation across {county.name}.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs mb-8">
            <table className="w-full text-left text-xs sm:text-sm text-slate-700">
              <thead className="bg-emerald-950 text-white font-bold text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4">Benchmark Metric</th>
                  <th className="p-4">FMCA-Accredited Mediation</th>
                  <th className="p-4">Contested Family Court Hearing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Average Duration</td>
                  <td className="p-4 text-emerald-700 font-bold">4 to 8 weeks</td>
                  <td className="p-4 text-rose-700 font-bold">12 to 18 months</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Estimated Cost Per Party</td>
                  <td className="p-4 text-emerald-700 font-bold">Illustrative £120-£160 MIAM; £500 MoJ Voucher Eligible</td>
                  <td className="p-4 text-rose-700 font-bold">Substantial private legal fees</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Statutory Requirement</td>
                  <td className="p-4">Applicant MIAM usually required unless exempt (FPR 2010 Pt 3)</td>
                  <td className="p-4">FPR Part 28.3 cost consideration (primarily finance)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Government Grant</td>
                  <td className="p-4 text-emerald-700 font-bold">MoJ £500 Voucher Scheme</td>
                  <td className="p-4">No litigation subsidy</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Statutory citations: Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10, Children and Families Act 2014. Verified standards via{' '}
            <a
              href="https://www.familymediationcouncil.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 underline font-semibold"
            >
              Family Mediation Council
            </a>{' '}
            and{' '}
            <a
              href="https://www.justice.gov.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 underline font-semibold"
            >
              Ministry of Justice
            </a>.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-emerald-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold">
            Schedule an Individual MIAM Assessment in {county.name}
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Speak directly with an accredited mediator. Appointments available within 24 to 48 hours via secure video or regional meeting rooms.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book MIAM Online
            </Link>
            <a
              href={`tel:${CAVENDISH_BRAND.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
            >
              <PhoneCallIcon className="w-4 h-4 text-amber-400" />
              <span data-cmd-contact="phone">{CAVENDISH_BRAND.formattedPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
