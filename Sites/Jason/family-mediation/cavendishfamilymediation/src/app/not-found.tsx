import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { CAVENDISH_BRAND } from '../config/brand';

export const metadata: Metadata = {
  title: `Page Not Found (404) | ${CAVENDISH_BRAND.shortName}`,
  description: `The requested page could not be found on ${CAVENDISH_BRAND.brandName}. Browse UK family mediation services, tools, or MIAM booking.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="w-full bg-slate-50 min-h-[70vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-2xl shadow-sm border-2 border-slate-200">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-2 font-mono">
          Error 404
        </span>
        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 mb-8 leading-relaxed">
          The page you are looking for does not exist, has been removed, or has been relocated within the {CAVENDISH_BRAND.brandName} portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition"
          >
            Return to Homepage
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-medium text-sm hover:bg-slate-200 transition"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
