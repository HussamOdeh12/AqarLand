'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { DISCIPLINES, PILLARS, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';
import { ServiceIndex } from '@/src/components/services/ServiceIndex';
import ClosingCtaBand from '@/components/ClosingCtaBand';

const DISCIPLINE_MEDIA: Record<string, string> = {
  'general-contracting': 'service-general-contracting',
  'building-maintenance': 'service-building-maintenance',
  'support-services': 'service-support-services',
  'project-management': 'service-project-management',
  'design-structural-analysis': 'service-design-structural',
  'project-execution': 'service-project-execution',
};

export default function ServicesView() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);

  useLineReveal(scopeRef);
  useImageReveal(scopeRef, '[data-image-reveal]', isAr);
  useHairlineDraw(scopeRef, '[data-hairline]', isAr);

  return (
    <div
      ref={scopeRef}
      className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]"
    >
      {/* Editorial Hero */}
      <section className="pt-32 sm:pt-36 pb-16 lg:pb-24 page-gutter border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
        <div className="mx-auto max-w-[1440px] space-y-8">
          <div data-line-reveal>
            <Eyebrow>{copy.services.eyebrow}</Eyebrow>
          </div>
          <h1
            data-line-reveal
            className="display-hero text-[#1F1A16] dark:text-[#F3EADD] max-w-[18ch]"
          >
            {copy.services.heading}
          </h1>
          <p
            data-line-reveal
            className="text-base sm:text-lg lg:text-xl text-[#6B6057] dark:text-[#B8AEA3] max-w-2xl leading-relaxed"
          >
            {copy.services.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#pillars"
              className="min-h-[44px] inline-flex items-center rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 px-5 py-2.5 text-sm font-semibold hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors"
            >
              {copy.services.jumpPillars}
            </a>
            <a
              href="#disciplines"
              className="min-h-[44px] inline-flex items-center rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 px-5 py-2.5 text-sm font-semibold hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors"
            >
              {copy.services.jumpDisciplines}
            </a>
          </div>
        </div>
      </section>

      {/* Dark Hover-Swap Index */}
      <ServiceIndex />

      {/* Three Core Pillars */}
      <section
        id="pillars"
        className="scroll-mt-24 bg-[#F3EADD] dark:bg-[#2B241E] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="space-y-3">
            <Eyebrow>{copy.services.jumpPillars}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.home.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                id={pillar.anchorId}
                className="scroll-mt-28 flex flex-col justify-between gap-6 rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#FBF7F1] dark:bg-[#1F1A16] p-7 lg:p-8"
              >
                <div className="space-y-4">
                  <span
                    dir="ltr"
                    className="inline-block text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                  >
                    {copy.services.pillarPrefix} {pillar.number}
                  </span>
                  <h3 className="text-2xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                    {isAr ? pillar.titleAr : pillar.titleEn}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                    {isAr ? pillar.summaryAr : pillar.summaryEn}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pt-5 text-sm text-[#1F1A16] dark:text-[#F3EADD]">
                  {(isAr ? pillar.highlightsAr : pillar.highlightsEn).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C2491D] dark:bg-[#E8845C]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Six Technical Disciplines (Preserving Legacy Anchors #01..#06) */}
      <section id="disciplines" className="scroll-mt-24 page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] space-y-20 lg:space-y-28">
          <div className="space-y-3">
            <Eyebrow>{copy.services.jumpDisciplines}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.home.buildHeading}
            </h2>
          </div>

          {DISCIPLINES.map((discipline, idx) => {
            const mediaFirst = idx % 2 === 1;
            const slotId = DISCIPLINE_MEDIA[discipline.id] ?? 'service-general-contracting';
            return (
              <div key={discipline.id} id={discipline.anchorId} className="scroll-mt-28 space-y-12">
                <Hairline />
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      mediaFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-3">
                      <span
                        dir="ltr"
                        className="inline-block text-sm font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                      >
                        {discipline.number}
                      </span>
                      <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                        {isAr ? discipline.titleAr : discipline.titleEn}
                      </h3>
                    </div>

                    <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                      {isAr ? discipline.fullDescAr : discipline.fullDescEn}
                    </p>

                    <div className="space-y-3 pt-2">
                      <p className="eyebrow-label text-[#8E3315] dark:text-[#E8845C]">
                        {copy.services.scopeLabel}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1F1A16] dark:text-[#F3EADD]">
                        {(isAr ? discipline.featuresAr : discipline.featuresEn).map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C2491D] dark:bg-[#E8845C]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <ActionLink
                        href={`${getLocalizedPath('/contact', lang)}?service=${discipline.slug}`}
                        isAr={isAr}
                        variant="primary"
                      >
                        {copy.services.requestBtn}
                      </ActionLink>
                    </div>
                  </div>

                  <div
                    data-image-reveal
                    className={`lg:col-span-6 ${mediaFirst ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <MediaSlot
                      id={slotId}
                      locale={lang}
                      sizes="(max-width: 1024px) 94vw, 45vw"
                    />
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <ClosingCtaBand />
    </div>
  );
}
