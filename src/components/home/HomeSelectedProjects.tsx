'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { PROJECT_PHOTOS_ARE_ACTUAL } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import { PROJECTS, formatAedAmount } from '@/src/data/projects';
import { getCopy } from '@/src/data/i18n';
import { useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

export function HomeSelectedProjects() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const featured = PROJECTS.filter((p) => p.featured);

  useLineReveal(scopeRef);
  useImageReveal(scopeRef, '[data-image-reveal]', isAr);

  return (
    <section
      ref={scopeRef}
      className="bg-[#FBF7F1] dark:bg-[#1F1A16] page-gutter py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div data-line-reveal>
              <Eyebrow>{copy.home.projectsEyebrow}</Eyebrow>
            </div>
            <h2
              data-line-reveal
              className="heading-section text-[#1F1A16] dark:text-[#F3EADD]"
            >
              {copy.home.projectsHeading}
            </h2>
          </div>

          <ActionLink href={getLocalizedPath('/projects', lang)} isAr={isAr} variant="ghost">
            {copy.home.projectsCta}
          </ActionLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((project) => {
            const slotId = `project-card-${String(project.order).padStart(2, '0')}`;
            return (
              <Link
                key={project.id}
                href={`${getLocalizedPath('/projects', lang)}?project=${project.id}`}
                className="group flex flex-col gap-5 focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-4 rounded-2xl"
              >
                <div data-image-reveal className="overflow-hidden rounded-2xl">
                  <MediaSlot
                    id={slotId}
                    locale={lang}
                    zoomOnHover
                    sizes="(max-width: 768px) 94vw, 30vw"
                  />
                </div>

                <div className="flex flex-col gap-3 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pt-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#6B6057] dark:text-[#B8AEA3]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${
                          project.status === 'completed'
                            ? 'bg-[#8E3315] dark:bg-[#E8845C]'
                            : 'bg-[#1793D4]'
                        }`}
                      />
                      <span>
                        {project.status === 'completed'
                          ? copy.home.statusCompleted
                          : copy.home.statusInProgress}
                      </span>
                    </span>
                    <span dir="ltr" className="tabular-nums">
                      {project.year ?? copy.projects.ongoing}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-[#1F1A16] dark:text-[#F3EADD] leading-snug group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C] transition-colors">
                    {isAr ? project.titleAr : project.titleEn}
                  </h3>

                  <div className="flex items-baseline justify-between gap-3 text-sm pt-1">
                    <span className="text-[#6B6057] dark:text-[#B8AEA3]">
                      {copy.home.valueLabel}
                    </span>
                    <span dir="ltr" className="font-semibold tabular-nums text-[#1F1A16] dark:text-[#F3EADD]">
                      {formatAedAmount(project.amountAed)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {!PROJECT_PHOTOS_ARE_ACTUAL && (
          <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pt-5">
            {copy.projects.illustrativeBanner}
          </p>
        )}
      </div>
    </section>
  );
}
