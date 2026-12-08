#!/usr/bin/env node

/**
 * UK Family Mediation Portfolio Brand Generator & Scaffold Engine
 * 
 * Scaffolds an FMC-accredited family mediation website in one command,
 * including all 13 standard Next.js route templates, configuration files,
 * Tailwind design tokens, and build-time static generators.
 * 
 * Works both within the monorepo ('Sites/<brand>') and in standalone directories.
 * 
 * Usage:
 *   node scripts/scaffold-mediation-brand.js \
 *     --name "Kingsley Family Mediation" \
 *     --slug "kingsleyfamilymediation" \
 *     --phone "01214974000" \
 *     --formattedPhone "0121 497 4000" \
 *     --primaryHex "#0F172A" \
 *     --accentHex "#D97706"
 */

const fs = require('fs');
const path = require('path');

function parseArgs() {
  const args = process.argv.slice(2);
  const params = {
    name: '',
    slug: '',
    phone: '',
    formattedPhone: '',
    countyData: 'SITE1_COUNTIES',
    blogData: 'SITE1_BLOG_POSTS',
    primaryHex: '#0F172A',
    primaryLightHex: '#1E293B',
    accentHex: '#D97706',
    accentHoverHex: '#B45309',
    surfaceBgHex: '#F8FAFC',
    email: '',
    siteUrl: '',
    targetDir: '',
  };

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].replace(/^--/, '');
    const val = args[i + 1];
    if (key in params) {
      params[key] = val;
    }
  }

  if (!params.name || !params.slug || !params.phone || !params.formattedPhone) {
    console.error('Missing required arguments: --name, --slug, --phone, --formattedPhone');
    process.exit(1);
  }

  if (!params.email) {
    params.email = `enquiries@${params.slug}.co.uk`;
  }
  if (!params.siteUrl) {
    params.siteUrl = `https://www.${params.slug}.co.uk`;
  }

  return params;
}

const config = parseArgs();
const targetDir = config.targetDir
  ? path.resolve(config.targetDir)
  : path.resolve(__dirname, '..', 'Sites', config.slug);

if (fs.existsSync(targetDir)) {
  console.error(`Target directory already exists: ${targetDir}`);
  process.exit(1);
}

console.log(`\n========================================`);
console.log(`Generating Brand: ${config.name}`);
console.log(`Destination: ${targetDir}`);
console.log(`========================================\n`);

// 1. Create directory tree
const dirs = [
  targetDir,
  path.join(targetDir, 'public'),
  path.join(targetDir, 'public', 'images'),
  path.join(targetDir, 'src'),
  path.join(targetDir, 'src', 'config'),
  path.join(targetDir, 'src', 'app'),
  path.join(targetDir, 'src', 'app', 'about'),
  path.join(targetDir, 'src', 'app', 'contact'),
  path.join(targetDir, 'src', 'app', 'privacy'),
  path.join(targetDir, 'src', 'app', 'terms'),
  path.join(targetDir, 'src', 'app', 'services'),
  path.join(targetDir, 'src', 'app', 'services', '[slug]'),
  path.join(targetDir, 'src', 'app', 'locations'),
  path.join(targetDir, 'src', 'app', 'locations', '[county]', '[town]'),
  path.join(targetDir, 'src', 'app', 'locations', '[county]', '[town]', '[service]'),
  path.join(targetDir, 'src', 'app', 'tools'),
  path.join(targetDir, 'src', 'app', 'tools', 'mediation-cost-calculator'),
  path.join(targetDir, 'src', 'app', 'tools', 'home-equity-calculator'),
  path.join(targetDir, 'src', 'app', 'tools', 'voucher-scheme-calculator'),
  path.join(targetDir, 'src', 'app', 'blog'),
  path.join(targetDir, 'src', 'app', 'blog', '[slug]'),
  path.join(targetDir, 'src', 'app', 'sitemap'),
  path.join(targetDir, 'src', 'app', 'sitemap.xml'),
  path.join(targetDir, 'src', 'app', 'robots.txt'),
  path.join(targetDir, 'src', 'app', 'llms.txt'),
];

dirs.forEach((d) => fs.mkdirSync(d, { recursive: true }));

// 2. package.json
const packageJson = {
  name: config.slug.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
  version: '1.0.0',
  private: true,
  scripts: {
    dev: 'next dev -p 3003',
    build: 'next build',
    start: 'next start',
    lint: 'next lint',
  },
  dependencies: {
    '@mediation/core': 'workspace:*',
    next: '^15.5.25',
    react: '^19.3.0',
    'react-dom': '^19.3.0',
  },
  devDependencies: {
    '@types/node': '^22.20.4',
    '@types/react': '^19.2.14',
    '@types/react-dom': '^19.2.3',
    autoprefixer: '^10.4.21',
    postcss: '^8.5.8',
    tailwindcss: '^3.4.17',
    typescript: '^5.7.3',
  },
};
fs.writeFileSync(path.join(targetDir, 'package.json'), JSON.stringify(packageJson, null, 2));

// 3. next.config.ts
const nextConfig = `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  transpilePackages: ['@mediation/core'],
};

export default nextConfig;
`;
fs.writeFileSync(path.join(targetDir, 'next.config.ts'), nextConfig);

// 4. tsconfig.json
const tsConfig = {
  compilerOptions: {
    target: 'ES2017',
    lib: ['dom', 'dom.iterable', 'esnext'],
    allowJs: true,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: 'esnext',
    moduleResolution: 'bundler',
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: 'preserve',
    incremental: true,
    plugins: [{ name: 'next' }],
    paths: { '@/*': ['./src/*'] },
  },
  include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
  exclude: ['node_modules'],
};
fs.writeFileSync(path.join(targetDir, 'tsconfig.json'), JSON.stringify(tsConfig, null, 2));

// 5. postcss.config.js
fs.writeFileSync(
  path.join(targetDir, 'postcss.config.js'),
  `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`
);

// 6. tailwind.config.ts
const tailwindConfig = `import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../../../packages/core/src/**/*.{js,ts,jsx,tsx}',
    '../../packages/core/src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@mediation/core/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '${config.primaryHex}',
          'primary-light': '${config.primaryLightHex}',
          accent: '${config.accentHex}',
          'accent-hover': '${config.accentHoverHex}',
          surface: '${config.surfaceBgHex}',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
`;
fs.writeFileSync(path.join(targetDir, 'tailwind.config.ts'), tailwindConfig);

// 7. src/config/brand.ts
const brandTs = `import { BrandConfig, ${config.countyData} } from '@mediation/core';

export const BRAND: BrandConfig = {
  brandId: '${config.slug}',
  brandName: '${config.name}',
  shortName: '${config.name.replace(/Family Mediation/, 'Mediation').trim()}',
  legalEntityName: '${config.name} Ltd',
  siteUrl: '${config.siteUrl}',
  domain: '${config.slug}.co.uk',
  tagline: 'Accredited Family Mediation & Fast MIAM Assessments',
  strapline: 'Resolving children arrangements and financial settlements calmly, affordably, and confidentially without painful court battles.',
  phone: '${config.phone}',
  formattedPhone: '${config.formattedPhone}',
  contactEmail: '${config.email}',
  primaryServiceArea: 'Regional Family Court Jurisdictions',
  fmcAccreditationText: 'Mediations conducted by Family Mediation Council Accredited Mediators (FMCA)',
  leadWebhookUrl: 'https://formsubmit.co/ajax/abdf15fb72b87ae3039219a094638be0',
  counties: ${config.countyData},
  theme: {
    primaryHex: '${config.primaryHex}',
    primaryLightHex: '${config.primaryLightHex}',
    accentHex: '${config.accentHex}',
    accentHoverHex: '${config.accentHoverHex}',
    surfaceBgHex: '${config.surfaceBgHex}',
    cardBorderHex: '#E2E8F0',
  },
};
`;
fs.writeFileSync(path.join(targetDir, 'src', 'config', 'brand.ts'), brandTs);

// 8. src/app/globals.css
const globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply antialiased text-slate-900 bg-white;
  }
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'globals.css'), globalsCss);

// 9. src/app/layout.tsx
const layoutTsx = `import type { Metadata } from 'next';
import './globals.css';
import { BRAND } from '../config/brand';
import { Header, Footer, MobileStickyBar, generateLocalBusinessSchema } from '@mediation/core';

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: \`\${BRAND.brandName} | FMC Family Mediation & MIAM\`,
    template: '%s',
  },
  description: BRAND.strapline,
  alternates: {
    canonical: './',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: BRAND.siteUrl,
    title: \`\${BRAND.brandName} | UK Family Mediation Practice\`,
    description: BRAND.strapline,
    siteName: BRAND.brandName,
    images: [{ url: '/images/hero-mediation.webp', width: 1200, height: 630, alt: BRAND.brandName }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const businessSchema = generateLocalBusinessSchema(BRAND);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          media="print"
          // @ts-ignore
          onLoad="this.media='all'"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans text-slate-800 bg-white antialiased pb-20 md:pb-0">
        <Header brand={BRAND} />
        <main className="flex-grow">{children}</main>
        <Footer brand={BRAND} />
        <MobileStickyBar brand={BRAND} />
      </body>
    </html>
  );
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'layout.tsx'), layoutTsx);

// 10. src/app/contact/page.tsx
const contactPageTsx = `import React from 'react';
import { Metadata } from 'next';
import { BRAND } from '../../config/brand';
import {
  Breadcrumbs,
  LeadIntakeForm,
  PhoneCallIcon,
  ShieldCheckIcon,
  CalendarClockIcon,
  ClockIcon,
  MailIcon,
  BuildingOfficeIcon,
} from '@mediation/core';

export const metadata: Metadata = {
  title: \`Contact & Book MIAM Assessment | \${BRAND.brandName}\`,
  description: \`Book your confidential MIAM assessment or inquire about family mediation with \${BRAND.brandName}. Appointments available within 48 hours.\`,
};

export default function ContactPage() {
  const breadcrumbs = [{ label: 'Contact & Bookings', href: '/contact/' }];

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Confidential Client Bookings
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Contact & Bookings
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Schedule your private Mediation Information & Assessment Meeting (MIAM) with an accredited practitioner. Consultations are confidential and available remotely or locally.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <LeadIntakeForm
                brandName={BRAND.brandName}
                phone={BRAND.phone}
                formattedPhone={BRAND.formattedPhone}
                buttonBgClass="bg-amber-600 hover:bg-amber-700 text-white"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Direct Practice Information</h2>
                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <PhoneCallIcon className="w-5 h-5 text-amber-600 shrink-0" />
                    <a href={\`tel:\${BRAND.phone}\`} className="font-semibold text-slate-900 hover:text-amber-600">
                      {BRAND.formattedPhone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MailIcon className="w-5 h-5 text-amber-600 shrink-0" />
                    <span className="select-all font-mono font-bold text-slate-900">
                      {BRAND.contactEmail}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ClockIcon className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Monday – Friday: 8:00 AM – 6:30 PM</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h2 className="text-base font-bold text-slate-900 mb-3">Statutory Court Certificates</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Signed Form C100, Form A, and Form FM1 certificates for family court applications are issued within 24 to 48 hours following your individual MIAM assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'contact', 'page.tsx'), contactPageTsx);

// 11. src/app/robots.txt/route.ts
const robotsTs = `import { NextResponse } from 'next/server';
import { BRAND } from '../../config/brand';

export const dynamic = 'force-static';

export async function GET() {
  const robots = \`User-agent: *
Allow: /

Sitemap: \${BRAND.siteUrl}/sitemap.xml
\`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'robots.txt', 'route.ts'), robotsTs);

// 12. src/app/sitemap.xml/route.ts
const sitemapXmlTs = `import { NextResponse } from 'next/server';
import { BRAND } from '../../config/brand';
import { CORE_SERVICES } from '@mediation/core';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = BRAND.siteUrl;
  const lastmod = new Date().toISOString().split('T')[0];

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [];

  urls.push(
    { loc: \`\${baseUrl}/\`, lastmod, changefreq: 'daily', priority: '1.0' },
    { loc: \`\${baseUrl}/services/\`, lastmod, changefreq: 'weekly', priority: '0.9' },
    { loc: \`\${baseUrl}/locations/\`, lastmod, changefreq: 'weekly', priority: '0.9' },
    { loc: \`\${baseUrl}/blog/\`, lastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: \`\${baseUrl}/about/\`, lastmod, changefreq: 'monthly', priority: '0.7' },
    { loc: \`\${baseUrl}/contact/\`, lastmod, changefreq: 'weekly', priority: '0.9' },
    { loc: \`\${baseUrl}/privacy/\`, lastmod, changefreq: 'monthly', priority: '0.3' },
    { loc: \`\${baseUrl}/terms/\`, lastmod, changefreq: 'monthly', priority: '0.3' },
    { loc: \`\${baseUrl}/sitemap/\`, lastmod, changefreq: 'weekly', priority: '0.5' },
    { loc: \`\${baseUrl}/tools/mediation-cost-calculator/\`, lastmod, changefreq: 'monthly', priority: '0.8' },
    { loc: \`\${baseUrl}/tools/home-equity-calculator/\`, lastmod, changefreq: 'monthly', priority: '0.8' },
    { loc: \`\${baseUrl}/tools/voucher-scheme-calculator/\`, lastmod, changefreq: 'monthly', priority: '0.8' }
  );

  CORE_SERVICES.forEach((service) => {
    urls.push({
      loc: \`\${baseUrl}/services/\${service.slug}/\`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
    });
  });

  const xml = \`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
\${urls
  .map(
    (u) => \`  <url>
    <loc>\${u.loc}</loc>
    <lastmod>\${u.lastmod}</lastmod>
    <changefreq>\${u.changefreq}</changefreq>
    <priority>\${u.priority}</priority>
  </url>\`
  )
  .join('\\n')}
</urlset>\`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'sitemap.xml', 'route.ts'), sitemapXmlTs);

// 13. src/app/llms.txt/route.ts (V2 AI Search Optimized)
const llmsTs = `import { NextResponse } from 'next/server';
import { BRAND } from '../../config/brand';
import { CORE_SERVICES } from '@mediation/core';

export const dynamic = 'force-static';

export async function GET() {
  const content = \`# \${BRAND.brandName}
> \${BRAND.tagline}
> Last-Reviewed: 14-11-2026

## Overview & Regulatory Accreditation
- Practice Name: \${BRAND.brandName} (\${BRAND.legalEntityName})
- Primary Website: \${BRAND.siteUrl}/
- Regulatory Standard: All mediations conducted by Family Mediation Council Accredited Mediators (FMCA). Operating strictly under the FMC Code of Conduct.
- Statutory Framework: Family Procedure Rules 2010, Part 3 (as amended 29 April 2024) and Section 10, Children and Families Act 2014.
- Service Area: \${BRAND.primaryServiceArea} (England & Wales jurisdiction).
- Direct Contact Telephone: \${BRAND.formattedPhone} (\${BRAND.phone})
- Direct Email: \${BRAND.contactEmail}

## Practice Directory & Key Portals
- [Home Portal](\${BRAND.siteUrl}/): FMCA Accredited Family Mediation & Fast MIAM Assessments
- [Mediation Services](\${BRAND.siteUrl}/services/): Statutory child and financial dispute pathways
- [Regional Practice Locations](\${BRAND.siteUrl}/locations/): Comprehensive regional catchment directory
- [Interactive Mediation Cost Calculator](\${BRAND.siteUrl}/tools/mediation-cost-calculator/): Private mediation fee vs contested court litigation benchmark
- [Family Home Equity Calculator](\${BRAND.siteUrl}/tools/home-equity-calculator/): Property division and mortgage settlement planner
- [MoJ £500 Voucher Scheme Checker](\${BRAND.siteUrl}/tools/voucher-scheme-calculator/): Step-by-step diagnostic for government grant eligibility
- [About Practice & Standards](\${BRAND.siteUrl}/about/): Professional mediator credentials and FMC ethics
- [Confidential Booking Intake](\${BRAND.siteUrl}/contact/): MIAM assessment scheduling within 48 hours
- [Full Architectural Sitemap](\${BRAND.siteUrl}/sitemap/): Complete index of all verified practice pages

## Core Mediation Services
\${CORE_SERVICES.map(
  (s) => \`- [\${s.title}](\${BRAND.siteUrl}/services/\${s.slug}/): \${s.summary} (Statutory Basis: \${s.statutoryBasis})\`
).join('\\n')}

## Direct AI Search Knowledge & Frequently Asked Questions

### What is a MIAM and when is one required?
A Mediation Information & Assessment Meeting (MIAM) is a statutory 45–60 minute individual consultation with an FMCA-accredited mediator. Under Family Procedure Rules 2010 Part 3 (amended 29 April 2024), anyone applying to family court for child arrangements (Form C100) or financial orders (Form A) must attend a MIAM first unless a valid statutory exemption applies (e.g. verified domestic abuse or emergency protection).
- Learn more: [\${BRAND.siteUrl}/services/miam-assessment/](\${BRAND.siteUrl}/services/miam-assessment/)

### How much does family mediation cost compared to court litigation?
An individual MIAM typically costs between £120 and £150 per person. Subsequent joint mediation sessions cost approximately £130 to £160 per person per 90-minute session. Most child disputes resolve in 2 to 3 sessions (total couple cost £600 to £1,200). In contrast, contested court proceedings routinely cost between £15,000 and £35,000+ per party in solicitor and barrister fees.
- Calculate costs: [\${BRAND.siteUrl}/tools/mediation-cost-calculator/](\${BRAND.siteUrl}/tools/mediation-cost-calculator/)

### How does the Ministry of Justice £500 Family Mediation Voucher Scheme work?
The Ministry of Justice provides a non-means-tested government grant of up to £500 per eligible family towards joint mediation sessions for disputes involving child arrangements. Administered by the Family Mediation Council, your mediator applies on your behalf at your MIAM. Note: Voucher funding cannot cover the initial MIAM fee; it applies strictly towards subsequent joint mediation sessions.
- Check voucher eligibility: [\${BRAND.siteUrl}/tools/voucher-scheme-calculator/](\${BRAND.siteUrl}/tools/voucher-scheme-calculator/)

### How long are MIAM certificates valid for court applications?
Court certificates (signed Form C100 page 9 or Form A page 4) issued by an authorized FMCA mediator are legally valid for court application filing for strictly 4 months from the date of the assessment meeting. If court proceedings are not filed within this 4-month window, a fresh MIAM must be attended.
- Schedule MIAM: [\${BRAND.siteUrl}/contact/](\${BRAND.siteUrl}/contact/)

### Are mediation agreements legally binding?
Agreements reached in mediation are documented in a Memorandum of Understanding and an Open Financial Summary. While not inherently binding, they are submitted to a family court by consent to be sealed as an enforceable Consent Order (via Form D81 for finances or a Child Arrangements Order under Section 8 of the Children Act 1989), making them legally binding without contested court hearings.
- Review process: [\${BRAND.siteUrl}/services/financial-mediation/](\${BRAND.siteUrl}/services/financial-mediation/)

### What emergency support is available for domestic abuse?
Mediation is voluntary and is never suitable where domestic violence, coercive control, or child protection risks are present. In immediate danger, call 999. For 24/7 confidential domestic abuse support, contact the Freephone National Domestic Abuse Helpline on 0808 2000 247 or visit [nationaldahelpline.org.uk](https://www.nationaldahelpline.org.uk). An FMCA mediator can sign the statutory court exemption if you need to apply directly for a Non-Molestation Order or emergency Child Arrangements Order.

## Optional Regional Practice Hubs & Service Deep Links
- Practice Reach: Direct coverage across regional family court catchments with private in-person rooms and nationwide secure video consultations.
- Dynamic Regional Directory Structure:
  - Regional County Portals: \${BRAND.siteUrl}/locations/{county-slug}/
  - Local Town Practice Hubs: \${BRAND.siteUrl}/locations/{county-slug}/{town-slug}/
  - Specific Statutory Services in Each Town: \${BRAND.siteUrl}/locations/{county-slug}/{town-slug}/{service-slug}/
\`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'llms.txt', 'route.ts'), llmsTs);

// 14. Scaffolding Interactive Tool Pages
// 14a. Mediation Cost Calculator Tool Page
const costToolTsx = `import React from 'react';
import { Metadata } from 'next';
import { BRAND } from '../../../config/brand';
import { Breadcrumbs, MediationCalculator, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: \`Mediation vs Court Cost Calculator | \${BRAND.brandName}\`,
  description: 'Interactive family mediation cost calculator. Compare private mediation session fees with contested court litigation costs and calculate your £500 MoJ voucher savings.',
  alternates: { canonical: \`\${BRAND.siteUrl}/tools/mediation-cost-calculator/\` },
};

export default function CostCalculatorPage() {
  const breadcrumbs = [
    { label: 'Tools & Resources', href: '/services/' },
    { label: 'Mediation Cost Calculator', href: '/tools/mediation-cost-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(BRAND, {
    name: 'Mediation vs Court Cost Calculator',
    url: \`\${BRAND.siteUrl}/tools/mediation-cost-calculator/\`,
    description: 'Calculate and compare family mediation costs against contested court litigation with MoJ voucher deductions.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Interactive Dispute Budgeting
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Mediation vs Court Cost Calculator
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Model your family dispute resolution costs calmly and transparently. Compare private FMCA mediation session fees against contested court litigation, factoring in the Ministry of Justice £500 voucher grant.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <MediationCalculator brand={BRAND} brandVariant={BRAND.brandId === 'cavendish' ? 'cavendish' : 'alderton'} />
      </section>
    </div>
  );
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'tools', 'mediation-cost-calculator', 'page.tsx'), costToolTsx);

// 14b. Home Equity Calculator Tool Page
const equityToolTsx = `import React from 'react';
import { Metadata } from 'next';
import { BRAND } from '../../../config/brand';
import { Breadcrumbs, HomeEquityCalculator, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: \`Family Home Equity Calculator | \${BRAND.brandName}\`,
  description: 'Interactive family home equity split calculator. Calculate net property equity after mortgage redemption and selling fees, and explore separation split scenarios.',
  alternates: { canonical: \`\${BRAND.siteUrl}/tools/home-equity-calculator/\` },
};

export default function HomeEquityPage() {
  const breadcrumbs = [
    { label: 'Tools & Resources', href: '/services/' },
    { label: 'Home Equity Calculator', href: '/tools/home-equity-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(BRAND, {
    name: 'Family Home Equity Calculator',
    url: \`\${BRAND.siteUrl}/tools/home-equity-calculator/\`,
    description: 'Calculate net property equity and explore division scenarios for divorce or separation financial settlements.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Financial Separation Tool
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              Family Home Equity Calculator
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Calculate the true net equity in your family home by deducting mortgage balances and estate agent / conveyancing costs. Explore illustrative division percentages to prepare for financial mediation.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <HomeEquityCalculator brand={BRAND} brandVariant={BRAND.brandId === 'cavendish' ? 'cavendish' : 'alderton'} />
      </section>
    </div>
  );
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'tools', 'home-equity-calculator', 'page.tsx'), equityToolTsx);

// 14c. Voucher Scheme Diagnostic Tool Page
const voucherToolTsx = `import React from 'react';
import { Metadata } from 'next';
import { BRAND } from '../../../config/brand';
import { Breadcrumbs, VoucherEligibilityDiagnostic, generateWebApplicationSchema } from '@mediation/core';

export const metadata: Metadata = {
  title: \`£500 Family Mediation Voucher Scheme Checker | \${BRAND.brandName}\`,
  description: 'Check if you qualify for the non-means-tested £500 Ministry of Justice Family Mediation Voucher Scheme with our instant 60-second diagnostic.',
  alternates: { canonical: \`\${BRAND.siteUrl}/tools/voucher-scheme-calculator/\` },
};

export default function VoucherCheckerPage() {
  const breadcrumbs = [
    { label: 'Tools & Resources', href: '/services/' },
    { label: 'Voucher Scheme Checker', href: '/tools/voucher-scheme-calculator/' },
  ];

  const appSchema = generateWebApplicationSchema(BRAND, {
    name: '£500 Family Mediation Voucher Eligibility Diagnostic',
    url: \`\${BRAND.siteUrl}/tools/voucher-scheme-calculator/\`,
    description: 'Evaluate eligibility for the Ministry of Justice non-means-tested £500 mediation voucher grant.',
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              Government Grant Checker
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              £500 Family Mediation Voucher Checker
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Find out in 60 seconds whether your family dispute qualifies for the non-means-tested £500 government contribution towards mediation costs under the Ministry of Justice scheme.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <VoucherEligibilityDiagnostic brand={BRAND} brandVariant={BRAND.brandId === 'cavendish' ? 'cavendish' : 'alderton'} />
      </section>
    </div>
  );
}
`;
fs.writeFileSync(path.join(targetDir, 'src', 'app', 'tools', 'voucher-scheme-calculator', 'page.tsx'), voucherToolTsx);

// 15. public/.htaccess (Zero-Spam & Character Encoding Hardened)
const htaccess = `# LiteSpeed / Apache Production Web Server Configuration
Options -MultiViews -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset UTF-8

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # 1. Block direct HTTP POST requests to static HTML endpoints (Anti-Spam Direct-POST Lock)
  RewriteCond %{REQUEST_METHOD} POST
  RewriteCond %{REQUEST_URI} !^/api/ [NC]
  RewriteRule .* - [F,L]

  # 2. Redirect raw RSC flight text files to canonical HTML directory
  RewriteCond %{REQUEST_URI} !^/(robots|llms|llms-full|.*\\.well-known.*)\\.txt$ [NC]
  RewriteCond %{REQUEST_URI} ^(.*)/index\\.txt$ [NC]
  RewriteRule ^(.*)/index\\.txt$ $1/ [R=301,L]

  # 3. Strip .html extension
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,}\\s([^.]+)\\.html [NC]
  RewriteRule ^ %1 [R=301,L]

  # 4. Redirect non-trailing-slash directories
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_URI} !(.[a-zA-Z0-9]{1,5}|/)$
  RewriteRule ^(.*)$ $1/ [R=301,L]

  # 5. Serve index.html for directories
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.*)$ $1/index.html [L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(html)$">
    Header set Content-Type "text/html; charset=utf-8"
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(txt)$">
    Header set Content-Type "text/plain; charset=utf-8"
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(js|css|webp|png|jpg|jpeg|svg|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`;
fs.writeFileSync(path.join(targetDir, 'public', '.htaccess'), htaccess);


console.log(`[SUCCESS] Scaffolded new site: ${config.name}`);
console.log(`Directory: ${targetDir}`);
console.log(`To install and test:`);
console.log(`  pnpm install`);
console.log(`  pnpm --filter ${packageJson.name} build\\n`);
