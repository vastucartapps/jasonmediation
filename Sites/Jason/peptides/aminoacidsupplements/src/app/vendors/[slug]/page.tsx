import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllVendors, getVendorById } from '@/data/suppliers';
import { getAllCompounds } from '@/data/compounds';
import { SITE_METADATA } from '@/data/site';
import {
  SITE_LAST_PUBLISHED_ISO,
  SITE_LAST_MODIFIED_ISO,
  SITE_LAST_MODIFIED_DISPLAY,
} from '@/data/freshness';
import { AminoReagentCard } from '@/components/AminoReagentCard';
import {
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Truck,
  FlaskConical,
  PackageCheck,
  ArrowRight,
  ChevronRight,
  Award,
  Clock,
  MapPin,
} from 'lucide-react';
import { OutboundPartnerLink } from '@/components/OutboundPartnerLink';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const vendors = getAllVendors();
  return vendors.map((v) => ({ slug: v.id }));
}

import { constructMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vendor = getVendorById(slug);
  if (!vendor) return {};

  const desc = `Independent UK laboratory audit of ${vendor.name} (${vendor.domain}): HPLC purity ≥${vendor.hplcBaseline}%, packaging standards, and verified catalog.`;

  return constructMetadata({
    title: `${vendor.name} UK Supplier Audit`,
    description: desc,
    path: `/vendors/${vendor.id}/`,
  });
}

export default async function VendorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vendor = getVendorById(slug);
  if (!vendor) notFound();

  const allCompounds = getAllCompounds();
  const suppliedCompounds = allCompounds.filter((c) =>
    vendor.verifiedCompounds.includes(c.slug)
  );
  const vendorPageUrl = `${SITE_METADATA.url}/vendors/${vendor.id}/`;

  const vendorJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${vendorPageUrl}#vendor`,
        name: vendor.name,
        url: vendor.baseUrl,
        description: `Independent UK laboratory audit of ${vendor.name} (${vendor.domain}) with HPLC baseline purity ≥${vendor.hplcBaseline}%.`,
      },
      {
        '@type': 'ItemList',
        '@id': `${vendorPageUrl}#catalog`,
        name: `Verified Research Reagents Supplied by ${vendor.name}`,
        numberOfItems: suppliedCompounds.length,
        itemListElement: suppliedCompounds.map((compound, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: `${compound.name} Research Reagent (${vendor.name})`,
            sku: `CAS-${compound.casNumber}`,
            image: `${SITE_METADATA.url}/icon-512x512.png`,
            description: compound.shortOverview,
            url: `${SITE_METADATA.url}/peptides/${compound.slug}/`,
            brand: {
              '@type': 'Brand',
              name: vendor.name,
            },
            offers: {
              '@type': 'Offer',
              url: `${SITE_METADATA.url}/peptides/${compound.slug}/`,
              priceCurrency: 'GBP',
              price: '39.99',
              priceValidUntil: '2027-12-31',
              itemCondition: 'https://schema.org/NewCondition',
              availability: 'https://schema.org/InStock',
              seller: { '@id': `${vendorPageUrl}#vendor` },
            },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_METADATA.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Verified UK Suppliers', item: `${SITE_METADATA.url}/vendors/` },
          { '@type': 'ListItem', position: 3, name: vendor.name, item: vendorPageUrl },
        ],
      },
    ],
  };

  return (
    <div className="container-ultra-wide py-8 md:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vendorJsonLd) }}
      />
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-600">
        <Link href="/" className="hover:text-indigo-800">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/vendors/" className="hover:text-indigo-800">
          Verified UK Suppliers
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-950 font-bold">{vendor.name}</span>
      </nav>

      {/* Supplier Profile Header Card */}
      <div className="bg-white rounded-3xl border border-zinc-200/90 p-6 sm:p-10 shadow-sm space-y-8 relative overflow-hidden bg-chem-lattice">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-100 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* Vendor Official Brand Logo */}
            {vendor.logoUrl && (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-zinc-200 shadow-md p-3 flex items-center justify-center flex-shrink-0">
                <img
                  src={vendor.logoUrl}
                  alt={`${vendor.name} UK verified laboratory supplier logo`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-emerald font-mono text-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Audited UK Commercial Partner</span>
                </span>
                <span className="badge-cobalt font-mono text-xs">
                  HPLC Purity ≥{vendor.hplcBaseline}%
                </span>
                <span className="badge-amber font-mono text-xs">
                  Est. {vendor.establishedYear}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 font-mono text-xs text-zinc-700">
                  Audited <time dateTime={SITE_LAST_MODIFIED_ISO}>{SITE_LAST_MODIFIED_DISPLAY}</time>
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight">
                {vendor.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{vendor.headquarters}</span>
                </span>
                <span>&middot;</span>
                <span>Domain: <strong className="text-zinc-900">{vendor.domain}</strong></span>
              </div>
            </div>
          </div>

          <OutboundPartnerLink
            href={vendor.baseUrl}
            className="px-6 py-3.5 rounded-xl bg-indigo-800 text-white font-semibold text-sm hover:bg-indigo-900 transition-colors shadow-md shadow-indigo-900/20 inline-flex items-center gap-2 flex-shrink-0"
          >
            <span>Visit Official {vendor.name} Store</span>
            <ExternalLink className="w-4 h-4" />
          </OutboundPartnerLink>
        </div>

        {/* Narrative Summary */}
        <p className="text-base text-zinc-700 leading-relaxed max-w-4xl">
          {vendor.productCatalogSummary}
        </p>

        {/* Audit Details 3-Col Elevated Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-xs">
          {/* 1. Analytical Quality Standards */}
          <div className="card-inner-elevated p-6 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200/80">
              <div className="font-mono font-bold text-xs uppercase text-indigo-900 flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100/80 flex items-center justify-center text-indigo-800">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <span>Analytical Standards</span>
              </div>
              <span className="badge-emerald text-[10px] py-0 px-2">≥{vendor.hplcBaseline}% HPLC</span>
            </div>
            <ul className="space-y-2 text-xs text-zinc-700 pt-1">
              {vendor.labTestingStandards.map((std, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-800 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{std}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Packaging & Cold-Chain */}
          <div className="card-inner-elevated p-6 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200/80">
              <div className="font-mono font-bold text-xs uppercase text-blue-800 flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100/80 flex items-center justify-center text-blue-700">
                  <PackageCheck className="w-4 h-4" />
                </div>
                <span>Packaging &amp; Cold-Chain</span>
              </div>
              <span className="badge-cobalt text-[10px] py-0 px-2">Type I Glass</span>
            </div>
            <p className="text-xs text-zinc-700 leading-relaxed pt-1">
              {vendor.packagingStandards}
            </p>
            <div className="pt-2 border-t border-zinc-100 text-[11px] font-mono text-zinc-600">
              Tamper-evident crimp seals &amp; desiccant preservation verified.
            </div>
          </div>

          {/* 3. UK & International Dispatch */}
          <div className="card-inner-elevated p-6 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200/80">
              <div className="font-mono font-bold text-xs uppercase text-indigo-800 flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100/80 flex items-center justify-center text-indigo-700">
                  <Truck className="w-4 h-4" />
                </div>
                <span>UK Express Dispatch</span>
              </div>
              <span className="badge-purple text-[10px] py-0 px-2">Tracked 24</span>
            </div>
            <ul className="space-y-2 text-xs text-zinc-700 font-mono pt-1">
              {vendor.dispatchLocations.map((loc, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0" />
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-zinc-100 text-[11px] font-mono text-zinc-600">
              Cold-pack insulated packaging for temperature-sensitive reagents.
            </div>
          </div>
        </div>
      </div>

      {/* Official Sourcing Links for Specific Categories */}
      {vendor.officialCategoryLinks && vendor.officialCategoryLinks.length > 0 && (
        <section className="bg-white rounded-3xl border border-zinc-200/90 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950">
            Official Research Categories at {vendor.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {vendor.officialCategoryLinks.map((catLink, i) => (
              <OutboundPartnerLink
                key={i}
                href={catLink.url}
                className="p-4 rounded-xl border border-zinc-200 hover:border-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center justify-between group text-left w-full"
              >
                <span className="font-semibold text-xs text-zinc-900 group-hover:text-indigo-800">
                  {catLink.categoryName}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-indigo-800" />
              </OutboundPartnerLink>
            ))}
          </div>
        </section>
      )}

      {/* Verified Compounds Supplied (Rich AminoReagentCard Grid) */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-zinc-200 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-indigo-800">
              Audited Catalog Inventory
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950">
              Reagents Verified with {vendor.name} ({suppliedCompounds.length})
            </h2>
          </div>
          <div className="text-xs font-mono text-zinc-600">
            ≥{vendor.hplcBaseline}% Third-Party Assay Guaranteed
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliedCompounds.map((compound) => (
            <AminoReagentCard key={compound.slug} compound={compound} />
          ))}
        </div>
      </section>
    </div>
  );
}
