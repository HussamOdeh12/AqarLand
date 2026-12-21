import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import HomeView from '@/components/views/HomeView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/',
  titleEn: 'Aqar Land | Contracting, Property Management & Maintenance in Abu Dhabi',
  titleAr: 'عقار لاند | المقاولات وإدارة العقارات والصيانة في أبوظبي',
  descriptionEn:
    'Emirati-owned contracting, property management, project management, and general maintenance in Abu Dhabi, UAE.',
  descriptionAr:
    'شركة إماراتية متخصصة في المقاولات وإدارة العقارات وإدارة المشاريع والصيانة العامة في أبوظبي.',
  keywordsAr: [
    'عقار لاند',
    'مقاولات عامة أبوظبي',
    'إدارة عقارات أبوظبي',
    'صيانة مباني أبوظبي',
    'بناء فلل أبوظبي',
  ],
});

export default function ArabicHomePage() {
  return <HomeView />;
}
