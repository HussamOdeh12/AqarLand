import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import ServicesView from '@/components/views/ServicesView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/services',
  titleEn: 'Services | Property Management, Construction & Maintenance — Aqar Land',
  titleAr: 'خدماتنا | إدارة العقارات والبناء والمقاولات والصيانة — عقار لاند',
  descriptionEn:
    'Property management, residential and commercial construction and contracting, and general maintenance services across Abu Dhabi.',
  descriptionAr:
    'خدمات إدارة العقارات، البناء والمقاولات، والصيانة العامة للفلل والمباني السكنية والتجارية في أبوظبي.',
});

export default function ArabicServicesPage() {
  return <ServicesView />;
}
