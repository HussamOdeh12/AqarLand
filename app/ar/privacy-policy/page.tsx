import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import PrivacyView from '@/components/views/PrivacyView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/privacy-policy',
  titleEn: 'Privacy Policy | Aqar Land (Aqarland Contracting & Transporting Est.)',
  titleAr: 'سياسة الخصوصية | عقار لاند',
  descriptionEn:
    'Privacy notice and project confidentiality practices for Aqarland Contracting & Transporting Est. in Abu Dhabi, UAE.',
  descriptionAr:
    'سياسة الخصوصية وسرية المخططات والمعلومات لدى مؤسسة عقارلاند للمقاولات العامة والنقل.',
});

export default function ArabicPrivacyPolicyPage() {
  return <PrivacyView />;
}
