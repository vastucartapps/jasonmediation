import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Editorial & Academic Contact | Trustly Pharma',
  description:
    'Contact the Trustly Pharma scientific curation team for CAS registry corrections, PubMed citations, or laboratory vendor inquiries.',
  alternates: {
    canonical: 'https://trustlypharma.uk/contact/',
  },
  openGraph: {
    title: 'Editorial & Academic Contact | Trustly Pharma',
    description:
      'Contact the Trustly Pharma scientific curation team for CAS registry corrections, PubMed citations, or laboratory vendor inquiries.',
    url: 'https://trustlypharma.uk/contact/',
    siteName: 'Trustly Pharma',
    type: 'website',
    images: [
      {
        url: 'https://trustlypharma.uk/icon-512x512.png',
        width: 512,
        height: 512,
        alt: 'Trustly Pharma Editorial and Academic Desk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Editorial & Academic Contact | Trustly Pharma',
    description:
      'Contact the Trustly Pharma scientific curation team for CAS registry corrections, PubMed citations, or laboratory vendor inquiries.',
    images: ['https://trustlypharma.uk/icon-512x512.png'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
