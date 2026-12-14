import { BrandConfig, FAQItem, TownLocation, ServiceItem, GuideArticle } from '../types';
import { SITE_LAST_MODIFIED_ISO } from '../config/freshness';

export interface ImageObjectOptions {
  id?: string;
  url: string;
  caption?: string;
  width?: number;
  height?: number;
  contentLocation?: any;
  name?: string;
  description?: string;
}

export function createStandardImageObject(
  brand: BrandConfig,
  options: ImageObjectOptions
) {
  const imageUrl = options.url.startsWith('http')
    ? options.url
    : `${brand.siteUrl}${options.url.startsWith('/') ? options.url : `/${options.url}`}`;

  return {
    '@type': 'ImageObject',
    ...(options.id ? { '@id': options.id } : {}),
    url: imageUrl,
    contentUrl: imageUrl,
    ...(options.name ? { name: options.name } : {}),
    caption: options.caption || `${brand.brandName} - Independent FMCA Mediators`,
    ...(options.description ? { description: options.description } : {}),
    ...(options.width ? { width: options.width } : {}),
    ...(options.height ? { height: options.height } : {}),
    license: `${brand.siteUrl}/terms/`,
    acquireLicensePage: `${brand.siteUrl}/contact/`,
    copyrightNotice: `© 2026 ${brand.legalEntityName}. All rights reserved.`,
    creditText: `${brand.brandName} Mediator Connection Service`,
    creator: {
      '@type': 'Organization',
      name: brand.brandName,
      url: brand.siteUrl,
    },
    copyrightHolder: {
      '@type': 'Organization',
      name: brand.legalEntityName,
      url: brand.siteUrl,
    },
    ...(options.contentLocation ? { contentLocation: options.contentLocation } : {}),
  };
}

export function generateLocalBusinessSchema(
  brand: BrandConfig,
  town?: TownLocation,
  service?: ServiceItem,
  inGraph = false
) {
  const pageUrl = town
    ? service
      ? `${brand.siteUrl}/locations/${town.countySlug}/${town.slug}/${service.slug}/`
      : `${brand.siteUrl}/locations/${town.countySlug}/${town.slug}/`
    : brand.siteUrl;

  const name = town
    ? service
      ? `${brand.brandName} - ${service.title} in ${town.name}`
      : `${brand.brandName} - Family Mediation in ${town.name}, ${town.county}`
    : brand.brandName;

  const description = town
    ? service
      ? `FMC-accredited ${service.title} in ${town.name}. Fast MIAM certificates, child arrangements, and financial settlements. Serving families and couples across ${town.name} and surrounding communities.`
      : `Accredited family mediation services in ${town.name}, ${town.county}. Rapid MIAM assessments and parenting plans. Designated court: ${town.designatedCourt.name}.`
    : brand.tagline;

  const postalAddress = town
    ? {
        '@type': 'PostalAddress',
        streetAddress: 'Online Video & Regional Consultation Venues',
        addressLocality: town.name,
        addressRegion: town.county,
        postalCode: town.postalDistricts[0],
        addressCountry: 'GB',
      }
    : {
        '@type': 'PostalAddress',
        streetAddress: brand.brandId === 'alderton' ? 'Rutland House, 23 Friar Lane' : 'Cavendish House, 14 Museum Street',
        addressLocality: brand.brandId === 'alderton' ? 'Leicester' : 'Ipswich',
        addressRegion: brand.brandId === 'alderton' ? 'Leicestershire' : 'Suffolk',
        postalCode: brand.brandId === 'alderton' ? 'LE1 5QQ' : 'IP1 1HE',
        addressCountry: 'GB',
      };

  return {
    ...(inGraph ? {} : { '@context': 'https://schema.org' }),
    '@type': 'Organization',
    '@id': `${pageUrl}#localbusiness`,
    name,
    legalName: brand.legalEntityName,
    url: pageUrl,
    telephone: brand.phone,
    email: brand.contactEmail,
    description,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: brand.phone,
        contactType: 'customer service',
        areaServed: 'GB',
        availableLanguage: 'English',
      },
    ],
    logo: createStandardImageObject(brand, {
      id: `${brand.siteUrl}/#logo`,
      url: '/icon.svg',
      caption: `${brand.brandName} - Independent FMCA Mediators`,
      width: 512,
      height: 512,
    }),
    image: createStandardImageObject(brand, {
      id: `${pageUrl}#primaryimage`,
      url: service?.cardImage || service?.heroImage || '/images/sincere-mediation-session.webp',
      width: 1200,
      height: 675,
      caption: town
        ? service
          ? `FMCA-accredited ${service.title} via independent mediators serving ${town.name}, ${town.county}`
          : `Independent FMCA-accredited mediator connection service for ${town.name}, ${town.county}`
        : `${brand.brandName} - Independent FMCA Mediator Connection Service`,
      contentLocation: town
        ? {
            '@type': 'Place',
            name: `${town.name} Family Mediation Services`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Online Video & Regional Consultation Venues',
              addressLocality: town.name,
              addressRegion: town.county,
              postalCode: town.postalDistricts[0],
              addressCountry: 'GB',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: town.coordinates.latitude,
              longitude: town.coordinates.longitude,
            },
          }
        : undefined,
    }),
    address: postalAddress,
    areaServed: town
      ? [
          {
            '@type': 'City',
            name: town.name,
          },
          {
            '@type': 'AdministrativeArea',
            name: town.county,
          },
        ]
      : brand.counties.map((c) => ({
          '@type': 'AdministrativeArea',
          name: c.name,
        })),
    sameAs: [
      ...(brand.socialLinks ? Object.values(brand.socialLinks).filter((url): url is string => Boolean(url)) : []),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Accredited UK Family Dispute Resolution Services',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Mediation Information and Assessment Meeting (MIAM)',
          description: 'Statutory individual assessment meeting with accredited FMC mediator for court certificate sign-off (Form C100 / Form A).',
          price: '130.00',
          priceCurrency: 'GBP',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          name: 'MoJ £500 Family Mediation Voucher Scheme',
          description: 'Ministry of Justice non-means-tested £500 grant applied directly toward mediation sessions for eligible child arrangements.',
          price: '0.00',
          priceCurrency: 'GBP',
          availability: 'https://schema.org/InStock',
        },
      ],
    },
    knowsAbout: [
      'Family Mediation Council (FMC) Accreditation Standards',
      'Mediation Information and Assessment Meeting (MIAM)',
      'Children and Families Act 2014 Section 10',
      'Family Procedure Rules 2010 Part 3 (as amended 29 April 2024)',
      'Children Act 1989 Section 8 Child Arrangements Orders',
      'Matrimonial Causes Act 1973 Section 25 Financial Remedy',
      'Parenting Plans and Holiday Rotas',
      'Pension Sharing Orders and CETV Division',
      'Ministry of Justice £500 Family Mediation Voucher Scheme',
    ],
  };
}

export function generateDefinedTermSetSchema(siteUrl: string) {
  return {
    '@type': 'DefinedTermSet',
    '@id': `${siteUrl}/#glossary`,
    name: 'UK Family Mediation Statutory Lexicon',
    hasDefinedTerm: [
      {
        '@type': 'DefinedTerm',
        name: 'MIAM (Mediation Information and Assessment Meeting)',
        description: 'A statutory pre-action dispute assessment required by Section 10 of the Children and Families Act 2014 prior to court application.',
        inDefinedTermSet: `${siteUrl}/#glossary`,
      },
      {
        '@type': 'DefinedTerm',
        name: 'Family Procedure Rules 2010 Part 3 (as amended 29 April 2024)',
        description: 'Procedural rules in England and Wales (amended 29 April 2024) requiring applicants to consider NCDR; under FPR Part 28.3, courts may take an unreasonable failure to attend a MIAM or mediate into account on costs, primarily in financial remedy proceedings (costs orders in children proceedings remain rare).',
        inDefinedTermSet: `${siteUrl}/#glossary`,
      },
      {
        '@type': 'DefinedTerm',
        name: 'Family Mediation Voucher Scheme',
        description: 'Ministry of Justice financial grant contributing up to £500 towards joint mediation sessions with FMCA mediators for qualifying disputes involving children (excludes initial MIAM fee).',
        inDefinedTermSet: `${siteUrl}/#glossary`,
      },
      {
        '@type': 'DefinedTerm',
        name: 'Consent Order',
        description: 'A legally binding court order prepared following independent legal advice from mediated proposals (MOU/OFS) and submitted for judicial approval by consent.',
        inDefinedTermSet: `${siteUrl}/#glossary`,
      },
    ],
  };
}

export function generateFAQSchema(faqs: FAQItem[], pageUrl?: string, inGraph = false) {
  if (!faqs || faqs.length === 0) return null;

  return {
    ...(inGraph ? {} : { '@context': 'https://schema.org' }),
    '@type': 'FAQPage',
    ...(pageUrl ? { '@id': `${pageUrl}#faq` } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(
  siteUrl: string,
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`,
    })),
  };
}

export function generateServiceSchema(
  brand: BrandConfig,
  service: ServiceItem,
  town?: TownLocation,
  inGraph = false
) {
  const serviceUrl = town
    ? `${brand.siteUrl}/locations/${town.countySlug}/${town.slug}/${service.slug}/`
    : `${brand.siteUrl}/services/${service.slug}/`;

  const imagePath = service.cardImage || service.heroImage || '/images/sincere-mediation-session.webp';
  const imageUrl = `${brand.siteUrl}${imagePath}`;

  const postalAddress = town
    ? {
        '@type': 'PostalAddress',
        streetAddress: 'Online Video & Regional Consultation Venues',
        addressLocality: town.name,
        addressRegion: town.county,
        postalCode: town.postalDistricts[0],
        addressCountry: 'GB',
      }
    : {
        '@type': 'PostalAddress',
        streetAddress: brand.brandId === 'alderton' ? 'Rutland House, 23 Friar Lane' : 'Cavendish House, 14 Museum Street',
        addressLocality: brand.brandId === 'alderton' ? 'Leicester' : 'Ipswich',
        addressRegion: brand.brandId === 'alderton' ? 'Leicestershire' : 'Suffolk',
        postalCode: brand.brandId === 'alderton' ? 'LE1 5QQ' : 'IP1 1HE',
        addressCountry: 'GB',
      };

  return {
    ...(inGraph ? {} : { '@context': 'https://schema.org' }),
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: town ? `${service.title} in ${town.name}` : service.title,
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      '@id': town
        ? `${brand.siteUrl}/locations/${town.countySlug}/${town.slug}/${service.slug}/#localbusiness`
        : `${brand.siteUrl}#localbusiness`,
      name: town ? `${brand.brandName} - ${service.title} in ${town.name}` : brand.brandName,
      legalName: brand.legalEntityName,
      url: serviceUrl,
      telephone: brand.phone,
      email: brand.contactEmail,
      image: imageUrl,
      address: postalAddress,
    },
    offers: {
      '@type': 'Offer',
      name: town ? `${service.title} in ${town.name}` : service.title,
      price: '130.00',
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
      url: serviceUrl,
    },
    image: createStandardImageObject(brand, {
      url: imagePath,
      width: 1200,
      height: 675,
      caption: town
        ? `FMC-accredited ${service.title} in ${town.name}, ${town.county}`
        : service.title,
      contentLocation: town
        ? {
            '@type': 'Place',
            name: `${town.name} Family Dispute Resolution`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Online Video & Regional Consultation Venues',
              addressLocality: town.name,
              addressRegion: town.county,
              postalCode: town.postalDistricts[0],
              addressCountry: 'GB',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: town.coordinates.latitude,
              longitude: town.coordinates.longitude,
            },
          }
        : undefined,
    }),
    description: service.summary,
    url: serviceUrl,
    areaServed: town
      ? {
          '@type': 'City',
          name: town.name,
        }
      : undefined,
  };
}

export function generateGeoImageSchema(
  brand: BrandConfig,
  imagePath: string,
  title: string,
  town?: TownLocation,
  service?: ServiceItem,
  inGraph = false
) {
  const caption = town
    ? service
      ? `FMCA-accredited ${service.title} via independent mediators serving ${town.name}, ${town.county}`
      : `Independent FMCA Mediator Connection Service serving ${town.name}, ${town.county}`
    : `${title} - ${brand.brandName}`;

  const imageObj = createStandardImageObject(brand, {
    url: imagePath,
    name: title,
    caption,
    description: `${caption}. Delivered in accordance with Family Procedure Rules 2010, Part 3 standards.`,
    contentLocation: town
      ? {
          '@type': 'Place',
          name: `${town.name} Family Mediation Services`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Online Video & Regional Consultation Venues',
            addressLocality: town.name,
            addressRegion: town.county,
            postalCode: town.postalDistricts[0],
            addressCountry: 'GB',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: town.coordinates.latitude,
            longitude: town.coordinates.longitude,
          },
        }
      : undefined,
  });

  return {
    ...(inGraph ? {} : { '@context': 'https://schema.org' }),
    ...imageObj,
  };
}

export function toIsoDateString(dateStr?: string, fallbackIso = '2026-10-15T09:00:00+00:00'): string {
  if (!dateStr) return fallbackIso;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return fallbackIso;
  const yyyy = parsed.getUTCFullYear();
  const mm = String(parsed.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(parsed.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T09:00:00+00:00`;
}

export interface AnswerHubArticleSchemaOptions {
  title: string;
  description: string;
  url: string;
  section?: string;
  datePublished?: string;
  dateModified?: string;
  inGraph?: boolean;
}

export function generateAnswerHubArticleSchema(
  brand: BrandConfig,
  options: AnswerHubArticleSchemaOptions
) {
  const imageUrl = `${brand.siteUrl}/images/hero-mediation.webp`;

  return {
    ...(options.inGraph ? {} : { '@context': 'https://schema.org' }),
    '@type': 'Article',
    '@id': `${options.url}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': options.url,
    },
    headline: options.title,
    description: options.description,
    articleSection: options.section || 'UK Family Mediation Q&A',
    image: createStandardImageObject(brand, {
      url: '/images/hero-mediation.webp',
      width: 1200,
      height: 630,
      caption: `${options.title} - ${brand.brandName}`,
    }),
    thumbnailUrl: imageUrl,
    author: {
      '@type': 'Organization',
      name: brand.brandName,
      url: brand.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: brand.brandName,
      logo: createStandardImageObject(brand, {
        url: '/icon.svg',
        width: 512,
        height: 512,
        caption: `${brand.brandName} Crest`,
      }),
    },
    datePublished: options.datePublished || '2026-12-07T09:00:00+00:00',
    dateModified: options.dateModified || SITE_LAST_MODIFIED_ISO,
  };
}

export function generateArticleSchema(brand: BrandConfig, article: GuideArticle) {
  const articleUrl = `${brand.siteUrl}/blog/${article.slug}/`;
  const imageUrl = `${brand.siteUrl}${article.image || '/images/sincere-mediation-session.webp'}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: article.title,
    description: article.summary,
    image: createStandardImageObject(brand, {
      url: article.image || '/images/sincere-mediation-session.webp',
      width: 1200,
      height: 675,
      caption: article.imageAlt || article.title,
    }),
    thumbnailUrl: imageUrl,
    author: {
      '@type': 'Organization',
      name: brand.brandName,
      url: brand.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: brand.brandName,
      logo: createStandardImageObject(brand, {
        url: '/icon.svg',
        width: 512,
        height: 512,
        caption: `${brand.brandName} Crest`,
      }),
    },
    datePublished: toIsoDateString(article.publishedDate, '2026-10-15T09:00:00+00:00'),
    dateModified: SITE_LAST_MODIFIED_ISO,
  };
}

export interface WebApplicationSchemaOptions {
  name: string;
  url: string;
  description: string;
  applicationCategory?: string;
}

export function generateWebApplicationSchema(
  brand: BrandConfig,
  tool: WebApplicationSchemaOptions
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: tool.name,
    serviceType: 'Interactive Family Mediation Calculation Tool',
    url: tool.url,
    description: tool.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: brand.brandName,
      url: brand.siteUrl,
      telephone: brand.formattedPhone,
    },
  };
}


