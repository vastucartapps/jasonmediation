import React from 'react';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../config/brand';
import { Breadcrumbs } from '@mediation/core';

export const metadata: Metadata = {
  title: `Terms of Engagement & Introducer Notice | Alderton`,
  description:
    'Terms of engagement, mediator introduction framework, Family Mediation Council standards, cancellation policies, and transparent fee arrangements.',
  alternates: {
    canonical: `${ALDERTON_BRAND.siteUrl}/terms/`,
  },
  openGraph: {
    title: `Terms of Engagement & Introducer Notice | Alderton`,
    description:
      'Terms of engagement, mediator introduction framework, Family Mediation Council standards, cancellation policies, and transparent fee arrangements.',
    url: `${ALDERTON_BRAND.siteUrl}/terms/`,
    type: 'website',
    images: [
      {
        url: `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `Terms of Engagement | ${ALDERTON_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Terms of Engagement & Introducer Notice | Alderton`,
    description:
      'Terms of engagement, mediator introduction framework, Family Mediation Council standards, cancellation policies, and transparent fee arrangements.',
    images: [`${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function TermsPage() {
  const breadcrumbs = [{ label: 'Terms of Engagement', href: '/terms/' }];

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />

      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-4">
            Terms of Engagement
          </h1>
          <p className="text-slate-600 text-sm">
            Professional engagement conditions governed by English law and the Family Mediation Council Standards Board.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              1. Introducer Role &amp; Nature of Mediation Services
            </h2>
            <p>
              {ALDERTON_BRAND.brandName} operates as an introductory and referral platform connecting separating couples with independent mediators accredited by the Family Mediation Council (FMCA). We do not provide legal advice or act as a firm of solicitors. The mediator acts as an impartial facilitator and does not represent either party. Independent legal advice from a family solicitor is recommended before converting mediation proposals into an enforceable Consent Order.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              2. Court Certification (MIAMs)
            </h2>
            <p>
              Attendance at a Mediation Information & Assessment Meeting does not compel a participant to continue into joint mediation. If either party or the mediator determines that mediation is unsuitable, or if one party declines to attend, the mediator will sign the applicant’s court form (Form C100 or Form A) in accordance with Family Procedure Rules Part 3.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              3. Fees and Appointments
            </h2>
            <p>
              Fees for MIAMs and joint sessions are fixed and transparent. Written notice of cancellation is requested at least 24 hours prior to scheduled meetings. Sessions may be conducted remotely via encrypted video conference or in designated regional meeting rooms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
