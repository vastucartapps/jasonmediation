import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ALDERTON_BRAND } from '../../config/brand';
import { Breadcrumbs } from '@mediation/core';

export const metadata: Metadata = {
  title: `Privacy & Confidentiality Policy | ${ALDERTON_BRAND.shortName}`,
  description:
    'Our commitment to professional confidentiality, GDPR compliance, and without-prejudice legal privilege in UK family mediation.',
  alternates: {
    canonical: `${ALDERTON_BRAND.siteUrl}/privacy/`,
  },
  openGraph: {
    title: `Privacy & Confidentiality Policy | ${ALDERTON_BRAND.shortName}`,
    description:
      'Our commitment to professional confidentiality, GDPR compliance, and without-prejudice legal privilege in UK family mediation.',
    url: `${ALDERTON_BRAND.siteUrl}/privacy/`,
    type: 'website',
    images: [
      {
        url: `${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`,
        width: 1200,
        height: 630,
        alt: `Privacy Policy | ${ALDERTON_BRAND.brandName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Privacy & Confidentiality Policy | ${ALDERTON_BRAND.shortName}`,
    description:
      'Our commitment to professional confidentiality, GDPR compliance, and without-prejudice legal privilege in UK family mediation.',
    images: [`${ALDERTON_BRAND.siteUrl}/images/hero-mediation.webp`],
  },
};

export default function PrivacyPage() {
  const breadcrumbs = [{ label: 'Privacy Policy', href: '/privacy/' }];

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />

      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-4">
            Privacy & Confidentiality Policy
          </h1>
          <p className="text-slate-600 text-sm">
            Last updated: November 2026. Data handling governed by UK GDPR &amp; Data Protection Act 2018; connected mediators follow the Family Mediation Council (FMC) Code of Practice.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              1. Professional Confidentiality & Legal Privilege
            </h2>
            <p>
              Under the Family Mediation Council Code of Practice, all information shared during mediation discussions, joint meetings, and intake consultations is strictly confidential and protected by common-law without-prejudice legal privilege. Neither party may disclose proposals or negotiations made within mediation in subsequent court proceedings.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              2. Exceptions to Confidentiality (Safeguarding & Crime)
            </h2>
            <p>
              In accordance with statutory duties, independent FMCA-accredited mediators connected through {ALDERTON_BRAND.brandName} are obligated to break confidentiality only in specific circumstances: where there is a risk of significant harm to a child or vulnerable adult, where there is reason to suspect money laundering or proceeds of crime, or where disclosure is required by law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              3. Data Collection & GDPR Compliance
            </h2>
            <p>
              {ALDERTON_BRAND.legalEntityName} collects enquiry contact details strictly for the purpose of connecting you with an independent FMCA-accredited mediator to arrange assessments and MIAM consultations. Sensitive financial disclosures and case files are handled directly by your chosen mediator under UK Data Protection Act 2018 and UK GDPR rules.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              4. Contacting the Practice
            </h2>
            <p>
              For data protection inquiries or requests regarding your personal records, please contact our Data Protection Officer at{' '}
              <Link href="/contact/" className="text-blue-600 hover:underline">
                <span dangerouslySetInnerHTML={{ __html: `<!--email_off-->${ALDERTON_BRAND.contactEmail}<!--/email_off-->` }} />
              </Link>{' '}
              or by telephone on <span data-cmd-contact="phone">{ALDERTON_BRAND.formattedPhone}</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
