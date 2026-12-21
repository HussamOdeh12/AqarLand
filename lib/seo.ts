import type { Metadata } from 'next';
import { BRAND } from '@/src/config/brand';
import type { Locale } from '@/src/data/content';

interface PageSeoInput {
  locale: Locale;
  path: string; // e.g. '/', '/services', '/projects', '/about', '/quality', '/contact', '/privacy-policy', '/terms-conditions'
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  keywordsEn?: string[];
  keywordsAr?: string[];
}

export function buildPageMetadata({
  locale,
  path,
  titleEn,
  titleAr,
  descriptionEn,
  descriptionAr,
  keywordsEn = [],
  keywordsAr = [],
}: PageSeoInput): Metadata {
  const cleanPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const enUrl = `${BRAND.domain}${cleanPath || '/'}`;
  const arUrl = `${BRAND.domain}/ar${cleanPath}`;
  const isAr = locale === 'ar';
  const title = isAr ? titleAr : titleEn;
  const description = isAr ? descriptionAr : descriptionEn;
  const canonicalUrl = isAr ? arUrl : enUrl;

  return {
    title,
    description,
    keywords: isAr ? keywordsAr : keywordsEn,
    metadataBase: new URL(BRAND.domain),
    authors: [{ name: BRAND.legalEn }],
    creator: BRAND.legalEn,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-AE': enUrl,
        'ar-AE': arUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: isAr ? BRAND.displayAr : BRAND.displayEn,
      locale: isAr ? 'ar_AE' : 'en_AE',
      alternateLocale: isAr ? ['en_AE'] : ['ar_AE'],
      type: 'website',
      images: [
        {
          url: '/images/hero/aqar-land-hero.jpg',
          width: 1200,
          height: 630,
          alt: isAr
            ? 'مشروع فيلا سكنية في أبوظبي بإدارة وتنفيذ عقار لاند'
            : 'Residential villa development in Abu Dhabi delivered by Aqar Land',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@AqarLand195',
      creator: '@AqarLand195',
      images: ['/images/hero/aqar-land-hero.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
