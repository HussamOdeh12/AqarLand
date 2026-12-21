import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import ContactView from '@/components/views/ContactView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/contact',
  titleEn: 'Contact Aqar Land | Abu Dhabi Contracting & Maintenance Inquiries',
  titleAr: 'اتصل بنا | استفسارات المقاولات والصيانة في أبوظبي — عقار لاند',
  descriptionEn:
    'Contact Aqar Land in Abu Dhabi by phone, WhatsApp, email, or our project inquiry form for contracting, property management, or maintenance.',
  descriptionAr:
    'تواصل مع عقار لاند في أبوظبي عبر الهاتف أو واتساب أو البريد الإلكتروني أو نموذج الاستفسار الهندسي.',
});

export default function ArabicContactPage() {
  return <ContactView />;
}
