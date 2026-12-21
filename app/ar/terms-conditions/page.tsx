import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import TermsView from '@/components/views/TermsView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/terms-conditions',
  titleEn: 'Terms & Conditions | Aqar Land (Aqarland Contracting & Transporting Est.)',
  titleAr: 'الشروط والأحكام | عقار لاند',
  descriptionEn:
    'Terms governing website access and project inquiries with Aqarland Contracting & Transporting Est. in Abu Dhabi, UAE.',
  descriptionAr:
    'الشروط والأحكام المنظمة لاستخدام الموقع الإلكتروني وطلبات الاستشارة لدى مؤسسة عقارلاند.',
});

export default function ArabicTermsConditionsPage() {
  return <TermsView />;
}
