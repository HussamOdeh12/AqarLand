'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { OWNERSHIP_STATEMENT, getLocalizedPath } from '@/src/data/content';
import { PROJECTS, computeProjectStats } from '@/src/data/projects';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { StatNumber } from '@/src/components/ui/StatNumber';
import { MediaSlot } from '@/src/components/media/MediaSlot';

export function HomeIntroGlance() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const stats = computeProjectStats(PROJECTS);
  const totalValueMillions = Number((stats.totalValueAed / 1_000_000).toFixed(2));

  useLineReveal(scopeRef);
  useImageReveal(scopeRef, '[data-image-reveal]', isAr);
  useHairlineDraw(scopeRef, '[data-hairline]', isAr);

  const glanceItems = [
    {
      id: 'ownership',
      value: 100,
      suffix: '%',
      decimals: 0,
      label: copy.home.glanceOwnershipLabel,
      sub: copy.home.glanceOwnershipSub,
    },
    {
      id: 'projects',
      value: stats.totalCount,
      suffix: '',
      decimals: 0,
      label: copy.home.glanceProjectsLabel,
      sub: copy.home.glanceProjectsSub,
    },
    {
      id: 'completed',
      value: stats.completedCount,
      suffix: '',
      decimals: 0,
      label: copy.home.glanceCompletedLabel,
      sub: copy.home.glanceCompletedSub,
    },
    {
      id: 'value',
      value: totalValueMillions,
      suffix: 'M',
      decimals: 2,
      label: copy.home.glanceValueLabel,
      sub: copy.home.glanceValueSub,
    },
  ];

  return (
    <div ref={scopeRef}>
      {/* Editorial Intro */}
      <section className="bg-[#FBF7F1] dark:bg-[#1F1A16] page-gutter py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div data-line-reveal>
              <Eyebrow>{copy.home.introEyebrow}</Eyebrow>
            </div>
            <h2
              data-line-reveal
              className="heading-section text-[#1F1A16] dark:text-[#F3EADD] max-w-[18ch]"
            >
              {copy.home.introHeading}
            </h2>
            <p
              data-line-reveal
              className="text-base sm:text-lg text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed max-w-xl"
            >
              {isAr ? OWNERSHIP_STATEMENT.bodyAr : OWNERSHIP_STATEMENT.bodyEn}
            </p>
            <div data-line-reveal className="pt-2">
              <ActionLink href={getLocalizedPath('/about', lang)} isAr={isAr} variant="ghost">
                {copy.home.introCta}
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-6" data-image-reveal>
            <MediaSlot id="home-intro-art" locale={lang} />
          </div>
        </div>
      </section>

      {/* At a Glance Band */}
      <section className="bg-[#F3EADD] dark:bg-[#2B241E] border-y border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div data-line-reveal>
                <Eyebrow>{copy.home.glanceEyebrow}</Eyebrow>
              </div>
              <h2
                data-line-reveal
                className="heading-section text-[#1F1A16] dark:text-[#F3EADD]"
              >
                {copy.home.glanceHeading}
              </h2>
            </div>
          </div>

          <Hairline />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0">
            {glanceItems.map((item, idx) => (
              <div
                key={item.id}
                className={`flex flex-col gap-3 ${
                  idx > 0
                    ? 'lg:border-s lg:border-[#1F1A16]/14 dark:lg:border-[#F3EADD]/14 lg:ps-8'
                    : ''
                } ${idx < glanceItems.length - 1 ? 'lg:pe-8' : ''}`}
              >
                <StatNumber
                  value={item.value}
                  decimals={item.decimals}
                  suffix={item.suffix}
                  className="text-[#1F1A16] dark:text-[#F3EADD]"
                />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    {item.label}
                  </p>
                  <p className="text-sm text-[#6B6057] dark:text-[#B8AEA3]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <Hairline />
        </div>
      </section>
    </div>
  );
}
