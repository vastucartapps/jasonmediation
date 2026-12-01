import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ALDERTON_BRAND } from '../../config/brand';
import {
  Breadcrumbs,
  ScalesOfJusticeIcon,
  AwardSealIcon,
  ShieldCheckIcon,
  CalendarClockIcon,
  CheckCircleIcon,
  PhoneCallIcon,
  AccreditationTrustBar,
} from '@mediation/core';

export const metadata: Metadata = {
  title: `About Our Mediator Network | ${ALDERTON_BRAND.shortName}`,
  description:
    'Learn about our UK mediator-connecting service, independent FMCA mediator verification via the FMC Register, and child-focused mediation standards.',
  alternates: {
    canonical: `${ALDERTON_BRAND.siteUrl}/about/`,
  },
    openGraph: {
    title: `About Our Mediator Network | ${ALDERTON_BRAND.shortName}`,
    description:
      'Learn about our UK mediator-connecting service, independent FMCA mediator verification via the FMC Register, and child-focused mediation standards.',
    url: `${ALDERTON_BRAND.siteUrl}/about/`,
    type: 'website',
    images: [
      {
        url: `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `About ${ALDERTON_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About Our Mediator Network | ${ALDERTON_BRAND.shortName}`,
    description:
      'Learn about our UK mediator-connecting service, independent FMCA mediator verification via the FMC Register, and child-focused mediation standards.',
    images: [`${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function AboutPage() {
  const breadcrumbs = [{ label: 'About Network', href: '/about/' }];

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Professional Standards & Ethics
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              About {ALDERTON_BRAND.brandName}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We operate as an introductory dispute resolution platform connecting separating parents and couples with independent mediators accredited by the Family Mediation Council (FMCA) across Leicestershire, Rutland, Lincolnshire, and Nottinghamshire.
            </p>
          </div>
        </div>
      </section>

      <AccreditationTrustBar />

      {/* Main Philosophy & Standards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 block mb-2">
                Our Foundational Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                Preserving Family Dignity, Protecting Children’s Futures
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Separation and divorce are among the most stressful transitions anyone can experience. When couples enter contentious court litigation, communication breaks down permanently, legal expenses escalate uncontrollably, and children bear the emotional burden.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {ALDERTON_BRAND.brandName} ({ALDERTON_BRAND.legalEntityName}) operates strictly as a mediator-connecting service, not a law firm. We connect separating parents and couples with independent Family Mediation Council Accredited Mediators (FMCA), whose individual FMC registration numbers are provided prior to engagement and can be verified on the official{' '}
                <a
                  href="https://www.familymediationcouncil.org.uk/find-local-mediator/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 font-semibold underline hover:text-amber-900"
                >
                  Family Mediation Council Register
                </a>.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
                  <AwardSealIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-slate-900 text-base">
                    FMC Accredited Mediators
                  </h3>
                  <p className="text-xs text-slate-700 font-medium">
                    Regulated under the Family Mediation Council Code of Conduct
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 text-xs text-slate-800 font-medium">
                <div className="flex items-start gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Statutory authorization to sign court forms C100 and Form A</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Strict adherence to confidentiality and without-prejudice privilege</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Robust safeguarding and domestic abuse screening protocols</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Rigorous continuous professional development and supervision</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Principles */}
          <div className="pt-8 border-t border-slate-200">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8 text-center">
              Our Guiding Principles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
                <ShieldCheckIcon className="w-8 h-8 text-amber-800 mb-3" />
                <h3 className="font-serif font-bold text-slate-950 text-base mb-2">
                  Absolute Impartiality
                </h3>
                <p className="text-xs text-slate-800 font-medium leading-relaxed">
                  Independent FMCA mediators we connect you with do not take sides, judge past actions, or impose decisions, supporting fair, balanced discussions where both voices are heard equally.
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
                <ScalesOfJusticeIcon className="w-8 h-8 text-amber-800 mb-3" />
                <h3 className="font-serif font-bold text-slate-950 text-base mb-2">
                  Legal &amp; Court Alignment
                </h3>
                <p className="text-xs text-slate-800 font-medium leading-relaxed">
                  Connected mediators adhere to Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10 of the Children and Families Act 2014; MOU proposals can be converted into a Consent Order via a solicitor.
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
                <CalendarClockIcon className="w-8 h-8 text-amber-800 mb-3" />
                <h3 className="font-serif font-bold text-slate-950 text-base mb-2">
                  Rapid Accessibility
                </h3>
                <p className="text-xs text-slate-800 font-medium leading-relaxed">
                  Family transitions cannot wait months. Independent mediators in our network typically offer individual MIAM appointments within 24 to 48 hours via online video and regional consultation venues.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold mb-2 text-white">
                Speak With an Accredited Mediator in Confidence
              </h2>
              <p className="text-xs sm:text-sm text-slate-100 font-medium">
                Appointments available this week via secure video or by arrangement across our East Midlands centres.
              </p>
            </div>
            <Link
              href="/contact/"
              className="flex-shrink-0 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book Confidential Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
