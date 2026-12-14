import React from 'react';
import { BrandConfig } from '../../types';
import { SITE_LAST_MODIFIED_ISO, SITE_LAST_MODIFIED_DISPLAY } from '../../config/freshness';
import { Breadcrumbs } from '../Breadcrumbs';
import { generateWebApplicationSchema } from '../../seo/schema';
import { TOOL_GUIDES } from '../../data/tool-guides';
import { ToolGuideSection } from './ToolGuideSection';

interface ToolPageShellProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
  slug: string;
  badge: string;
  title: string;
  heroIntro: string;
  schemaName: string;
  schemaDescription: string;
  children: React.ReactNode;
}

export const ToolPageShell: React.FC<ToolPageShellProps> = ({
  brand,
  brandVariant = 'alderton',
  slug,
  badge,
  title,
  heroIntro,
  schemaName,
  schemaDescription,
  children,
}) => {
  const isAlderton = brandVariant === 'alderton';
  const guideContent = TOOL_GUIDES[slug];

  const breadcrumbs = [
    { label: 'Calculators & Tools', href: '/tools/' },
    { label: title, href: `/tools/${slug}/` },
  ];

  const appSchema = generateWebApplicationSchema(brand, {
    name: schemaName,
    url: `${brand.siteUrl}/tools/${slug}/`,
    description: schemaDescription,
  });

  return (
    <div className="w-full bg-white">
      <Breadcrumbs items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <section className={`${isAlderton ? 'bg-slate-900' : 'bg-emerald-950'} text-white py-14 lg:py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
              {title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {heroIntro}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-400">
              Updated <time dateTime={SITE_LAST_MODIFIED_ISO}>{SITE_LAST_MODIFIED_DISPLAY}</time>
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {children}
      </section>
      {guideContent && (
        <ToolGuideSection brand={brand} brandVariant={brandVariant} content={guideContent} />
      )}
    </div>
  );
};
