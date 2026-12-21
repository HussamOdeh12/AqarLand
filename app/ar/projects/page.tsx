import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import ProjectsView from '@/components/views/ProjectsView';

export const metadata: Metadata = buildPageMetadata({
  locale: 'ar',
  path: '/projects',
  titleEn: 'Projects | Residential Villas & Redesign Works — Aqar Land',
  titleAr: 'المشاريع | مشاريع الفلل السكنية والتعديلات — عقار لاند',
  descriptionEn:
    'Documented portfolio of eight residential villa construction and modification projects in Abu Dhabi.',
  descriptionAr:
    'استعرض محفظة عقار لاند التي تضم ثمانية مشاريع سكنية وتعديلات داخلية موثقة في أبوظبي.',
});

export default function ArabicProjectsPage() {
  return (
    <Suspense fallback={null}>
      <ProjectsView />
    </Suspense>
  );
}
