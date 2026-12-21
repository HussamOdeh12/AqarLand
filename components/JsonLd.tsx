import React from 'react';
import { BRAND, getActiveContacts } from '@/src/config/brand';
import { DISCIPLINES, PILLARS, type Locale } from '@/src/data/content';

export default function JsonLd({ locale = 'en' }: { locale?: Locale }) {
  const contacts = getActiveContacts();

  const schemaOrganization = {
    '@context': 'https://schema.org',
    '@type': ['GeneralContractor', 'Organization'],
    name: locale === 'ar' ? BRAND.displayAr : BRAND.displayEn,
    alternateName: [BRAND.displayEn, BRAND.displayAr, BRAND.legalEn, BRAND.legalAr],
    legalName: BRAND.legalEn,
    url: locale === 'ar' ? `${BRAND.domain}/ar` : BRAND.domain,
    logo: `${BRAND.domain}/icon.svg`,
    description:
      locale === 'ar'
        ? 'شركة إماراتية متخصصة في المقاولات وإدارة العقارات وإدارة المشاريع والصيانة العامة في أبوظبي.'
        : 'Emirati-owned contracting, property management, project management, and general maintenance in Abu Dhabi, UAE.',
    telephone: contacts.landline,
    email: contacts.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.cityEn,
      addressCountry: 'AE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BRAND.coordinates.lat,
      longitude: BRAND.coordinates.lng,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: contacts.mobile,
        contactType: 'customer service',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
      },
      {
        '@type': 'ContactPoint',
        telephone: contacts.landline,
        contactType: 'customer service',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
      },
    ],
    sameAs: [BRAND.social.facebook, BRAND.social.instagram, BRAND.social.twitter],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name:
        locale === 'ar'
          ? 'خدمات عقار لاند للمقاولات وإدارة العقارات والصيانة'
          : 'Aqar Land Contracting, Property Management & Maintenance Services',
      itemListElement: [
        ...PILLARS.map((pillar) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: locale === 'ar' ? pillar.titleAr : pillar.titleEn,
            description: locale === 'ar' ? pillar.summaryAr : pillar.summaryEn,
          },
        })),
        ...DISCIPLINES.map((cat) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: locale === 'ar' ? cat.titleAr : cat.titleEn,
            description: locale === 'ar' ? cat.shortDescAr : cat.shortDescEn,
          },
        })),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrganization) }}
    />
  );
}
