import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import AboutView from '@/components/views/AboutView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/about',
  titleEn: 'About Aqar Land | Emirati-Owned Contracting Enterprise in Abu Dhabi',
  titleAr: 'من نحن | عقار لاند للمقاولات وإدارة العقارات في أبوظبي',
  descriptionEn:
    '100% Emirati-owned and led by UAE nationals, Aqarland Contracting & Transporting Est. delivers contracting, property management, and maintenance in Abu Dhabi.',
  descriptionAr:
    'تعرف على مؤسسة عقارلاند للمقاولات العامة والنقل (عقار لاند)، مؤسسة إماراتية بنسبة 100% في أبوظبي.',
});

export default function ArabicAboutPage() {
  return <AboutView />;
}
