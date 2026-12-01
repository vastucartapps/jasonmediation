/**
 * Single Source of Truth (SSOT) for shared corporate and contact records.
 * Updating values here cascades across all pages, structured JSON-LD schemas,
 * click-to-call buttons, and contact forms.
 */
export const GLOBAL_CONTACT = {
  // Central Tracking Telephone - strictly configured as single source of truth
  phone: '08008611050',
  formattedPhone: '0800 861 1050',
  telUri: 'tel:08008611050',

  // Emergency & Domestic Abuse Signposting (Statutory UK Family Law Requirement)
  nationalDomesticAbuseHelpline: '0808 2000 247',
  childline: '0800 1111',

  // Office hours
  openingHoursSpecification: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '18:00',
    },
    {
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '13:00',
    },
  ],
  openingHoursText: 'Monday to Friday: 8:30am – 6:00pm | Saturday: 9:00am – 1:00pm',

  // Professional Accreditations & Statutory Rules
  accreditationBody: 'Family Mediation Council (FMC)',
  regulatoryStandards: 'FMC Code of Professional Conduct',
  fmcaAttributionStandard: 'All mediations conducted by Family Mediation Council Accredited Mediators (FMCA)',
  courtStandardsCitation: 'Section 10 of the Children and Families Act 2014 & Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)',
  statutoryRuleFormalTitle: 'Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)',
  miamCertificateValidityMonths: 4,
  mojVoucherGrantAmount: 500,
  dataLastVerified: '14-11-2026',

  // Form Submission & Lead Notification Destination (SSOT for all brands)
  leadRecipientEmail: 'comms@1str.co.uk',
  formSubmitToken: 'comms@1str.co.uk',
  leadSubmitEndpoint: 'https://formsubmit.co/ajax/comms@1str.co.uk',
  leadWebhookEndpoint: 'https://formsubmit.co/ajax/comms@1str.co.uk',

  // Matomo Analytics Infrastructure (Client Cluster: analytics.1str.co.uk)
  matomoBaseUrl: '//analytics.1str.co.uk/',
};

export const ALDERTON_CONTACT = {
  ...GLOBAL_CONTACT,
  brandName: 'Alderton Family Mediation',
  legalName: 'Alderton Family Mediation Services Ltd',
  email: 'enquiries@aldertonfamilymediation.co.uk',
  siteUrl: 'https://www.aldertonfamilymediation.co.uk',
  phone: '03300100199',
  formattedPhone: '03300 100 199',
  telUri: 'tel:03300100199',
  headOfficeAddress: {
    street: 'Rutland House, 23 Friar Lane',
    locality: 'Leicester',
    region: 'Leicestershire',
    postalCode: 'LE1 5QQ',
    country: 'GB',
  },
  matomoSiteId: '110', // Matomo Site ID for Alderton Family Mediation
  socialLinks: {
    facebook: 'https://www.facebook.com/aldertonfamilymediation.co.uk',
    pinterest: 'https://www.pinterest.com/aldertonfamilymediation/',
    linkedin: 'https://www.linkedin.com/company/alderton-family-mediation-co-uk/',
  },
};

export const CAVENDISH_CONTACT = {
  ...GLOBAL_CONTACT,
  brandName: 'Cavendish Family Mediation',
  legalName: 'Cavendish Family Mediation Practice Ltd',
  email: 'enquiries@cavendishfamilymediation.co.uk',
  siteUrl: 'https://www.cavendishfamilymediation.co.uk',
  phone: '03300100217',
  formattedPhone: '03300 100 217',
  telUri: 'tel:03300100217',
  headOfficeAddress: {
    street: 'Cavendish Chambers, 14 Museum Street',
    locality: 'Ipswich',
    region: 'Suffolk',
    postalCode: 'IP1 1HE',
    country: 'GB',
  },
  matomoSiteId: '111', // Matomo Site ID for Cavendish Family Mediation
  socialLinks: {
    facebook: 'https://www.facebook.com/cavendish.family.mediation.co.uk',
    pinterest: 'https://www.pinterest.com/cavendishfamilymediation/',
    linkedin: 'https://www.linkedin.com/company/cavendish-family-mediation-co-uk/',
  },
};
