import { BrandConfig, SITE1_COUNTIES, ALDERTON_CONTACT } from '@mediation/core';

export const ALDERTON_BRAND: BrandConfig = {
  brandId: 'alderton',
  brandName: 'Alderton Family Mediation',
  shortName: 'Alderton Mediation',
  legalEntityName: 'Alderton Family Mediation Services Ltd',
  siteUrl: 'https://www.aldertonfamilymediation.co.uk',
  domain: 'aldertonfamilymediation.co.uk',
  tagline: 'FMCA-Accredited Family Mediation & Fast MIAM Assessments in the East Midlands',
  strapline: 'Resolving children arrangements and financial settlements calmly, affordably, and confidentially without painful court battles.',
  phone: ALDERTON_CONTACT.phone, // SSOT: 03300100199
  formattedPhone: ALDERTON_CONTACT.formattedPhone, // SSOT: 03300 100 199
  contactEmail: ALDERTON_CONTACT.email,
  primaryServiceArea: 'Leicestershire, Rutland, Lincolnshire & Nottinghamshire',
  fmcAccreditationText: 'Mediations conducted by Family Mediation Council Accredited Mediators (FMCA)',
  leadWebhookUrl: ALDERTON_CONTACT.leadWebhookEndpoint,
  leadRecipientEmail: ALDERTON_CONTACT.leadRecipientEmail,
  counties: SITE1_COUNTIES,
  matomoSiteId: ALDERTON_CONTACT.matomoSiteId,
  matomoBaseUrl: ALDERTON_CONTACT.matomoBaseUrl,
  socialLinks: ALDERTON_CONTACT.socialLinks,
  theme: {
    primaryHex: '#0B192C',
    primaryLightHex: '#1E3E62',
    accentHex: '#D97706',
    accentHoverHex: '#B45309',
    surfaceBgHex: '#F8FAFC',
    cardBorderHex: '#E2E8F0',
  },
};
