import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import QualityView from '@/components/views/QualityView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/quality',
  titleEn: 'Quality & Approach | Standards & Delivery Process — Aqar Land',
  titleAr: 'الجودة والمنهجية | معايير التنفيذ في أبوظبي — عقار لاند',
  descriptionEn:
    'Our three-step delivery process and six quality principles governing safety, cost-effectiveness, and timelines in Abu Dhabi.',
  descriptionAr:
    'منهجية عقار لاند في التصميم والتحليل الإنشائي وتخطيط التنفيذ ومبادئ الجودة والسلامة في أبوظبي.',
});

export default function ArabicQualityApproachAliasPage() {
  return <QualityView />;
}
