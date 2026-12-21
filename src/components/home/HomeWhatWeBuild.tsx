'use client';

import React, { useRef, useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { DISCIPLINES, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

const DISCIPLINE_SLOT_IDS: Record<string, string> = {
  'general-contracting': 'service-general-contracting',
  'building-maintenance': 'service-building-maintenance',
  'support-services': 'service-support-services',
  'project-management': 'service-project-management',
  'design-structural-analysis': 'service-design-structural',
  'project-execution': 'service-project-execution',
};

export function HomeWhatWeBuild() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);

  useLineReveal(scopeRef);
  useHairlineDraw(scopeRef, '[data-hairline]', isAr);

  const activeDiscipline = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0];

  return (
    <section
      ref={scopeRef}
      className="bg-[#F3EADD] dark:bg-[#2B241E] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div data-line-reveal>
              <Eyebrow>{copy.home.buildEyebrow}</Eyebrow>
            </div>
            <h2
              data-line-reveal
              className="heading-section text-[#1F1A16] dark:text-[#F3EADD] max-w-[20ch]"
            >
              {copy.home.buildHeading}
            </h2>
          </div>
          <p className="text-sm text-[#6B6057] dark:text-[#B8AEA3]">{copy.home.buildHint}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Hover / Focus List */}
          <div className="lg:col-span-6 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
            {DISCIPLINES.map((discipline) => {
              const isActive = discipline.id === activeDiscipline.id;
              return (
                <div
                  key={discipline.id}
                  className="border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(discipline.id)}
                    onFocus={() => setActiveId(discipline.id)}
                    onClick={() => setActiveId(discipline.id)}
                    aria-pressed={isActive}
                    className={`w-full py-5 lg:py-6 flex items-baseline gap-5 text-start transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1F1A16] dark:text-[#F3EADD]'
                        : 'text-[#6B6057] dark:text-[#B8AEA3] hover:text-[#1F1A16] dark:hover:text-[#F3EADD]'
                    }`}
                  >
                    <span
                      dir="ltr"
                      className={`text-xs font-semibold tabular-nums shrink-0 ${
                        isActive ? 'text-[#8E3315] dark:text-[#E8845C]' : ''
                      }`}
                    >
                      {discipline.number}
                    </span>
                    <span className="flex-1 text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight">
                      {isAr ? discipline.titleAr : discipline.titleEn}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 bg-[#C2491D] dark:bg-[#E8845C] self-center"
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Live Preview Slot */}
          <div className="lg:col-span-6 space-y-5">
            <MediaSlot
              key={activeDiscipline.id}
              id={DISCIPLINE_SLOT_IDS[activeDiscipline.id] ?? 'service-general-contracting'}
              locale={lang}
              sizes="(max-width: 1024px) 94vw, 45vw"
            />
            <div className="space-y-3 pt-1">
              <p className="text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                {isAr ? activeDiscipline.shortDescAr : activeDiscipline.shortDescEn}
              </p>
              <ActionLink
                href={`${getLocalizedPath('/services', lang)}#${activeDiscipline.anchorId}`}
                isAr={isAr}
                variant="ghost"
              >
                {copy.home.buildAction}
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
