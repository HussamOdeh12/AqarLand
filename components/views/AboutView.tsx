'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { BRAND } from '@/src/config/brand';
import {
  CORE_VALUES,
  MISSION_PILLARS,
  MISSION_STATEMENT,
  OWNERSHIP_STATEMENT,
  VISION_STATEMENT,
  getLocalizedPath,
} from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';
import ClosingCtaBand from '@/components/ClosingCtaBand';

export default function AboutView() {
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
      {/* Editorial Statement & Arch Photo */}
      <section className="pt-32 sm:pt-36 pb-20 lg:pb-28 page-gutter border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div data-line-reveal>
              <Eyebrow>{copy.about.eyebrow}</Eyebrow>
            </div>
            <h1
              data-line-reveal
              className="display-hero text-[#1F1A16] dark:text-[#F3EADD] max-w-[14ch]"
            >
              {copy.about.heading}
            </h1>
            <p
              data-line-reveal
              className="text-base sm:text-lg lg:text-xl text-[#6B6057] dark:text-[#B8AEA3] max-w-2xl leading-relaxed"
            >
              {copy.about.subtitle}
            </p>
            <div data-line-reveal className="pt-2">
              <ActionLink href={getLocalizedPath('/quality', lang)} isAr={isAr} variant="primary">
                {copy.about.qualityBtn}
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-5" data-image-reveal>
            <div className="mx-auto max-w-md lg:ms-auto lg:me-0">
              <MediaSlot
                id="about-hq-arch"
                locale={lang}
                arch
                priority
                sizes="(max-width: 1024px) 92vw, 38vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ownership & Legal Entity */}
      <section className="bg-[#F3EADD] dark:bg-[#2B241E] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <Eyebrow>{copy.about.identityEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? OWNERSHIP_STATEMENT.headingAr : OWNERSHIP_STATEMENT.headingEn}
            </h2>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed max-w-2xl">
              {isAr ? OWNERSHIP_STATEMENT.bodyAr : OWNERSHIP_STATEMENT.bodyEn}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center gap-6 border-t lg:border-t-0 lg:border-s border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pt-8 lg:pt-0 lg:ps-12">
            <div className="space-y-1.5">
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">{copy.about.legalLabel}</p>
              <p className="text-lg font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                {isAr ? BRAND.legalAr : BRAND.legalEn}
              </p>
            </div>
            <Hairline />
            <div className="space-y-1.5">
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">{copy.about.hqLabel}</p>
              <p className="text-lg font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                {isAr ? BRAND.locationAr : BRAND.locationEn}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#1F1A16] text-[#F3EADD] page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-5 border-t border-[#F3EADD]/14 pt-8">
            <Eyebrow onDark>{copy.about.visionEyebrow}</Eyebrow>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#F3EADD]">
              {copy.about.visionHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#B8AEA3] leading-relaxed">
              {isAr ? VISION_STATEMENT.ar : VISION_STATEMENT.en}
            </p>
          </div>

          <div className="space-y-5 border-t border-[#F3EADD]/14 pt-8">
            <Eyebrow onDark>{copy.about.missionEyebrow}</Eyebrow>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#F3EADD]">
              {copy.about.missionHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#B8AEA3] leading-relaxed">
              {isAr ? MISSION_STATEMENT.ar : MISSION_STATEMENT.en}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Hairline Grid */}
      <section className="border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="space-y-3">
            <Eyebrow>{copy.about.valuesEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.about.valuesHeading}
            </h2>
          </div>

          <Hairline />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.num}
                className={`space-y-4 ${
                  idx > 0
                    ? 'lg:border-s lg:border-[#1F1A16]/14 dark:lg:border-[#F3EADD]/14 lg:ps-8'
                    : ''
                }`}
              >
                <span
                  dir="ltr"
                  className="inline-block text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                >
                  {val.num}
                </span>
                <h3 className="text-xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                  {isAr ? val.titleAr : val.titleEn}
                </h3>
                <p className="text-sm text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                  {isAr ? val.descAr : val.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Mission Pillars */}
      <section className="bg-[#F3EADD] dark:bg-[#2B241E] page-gutter py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="space-y-3">
            <Eyebrow>{copy.about.missionPillarsEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.about.missionPillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MISSION_PILLARS.map((pillar) => (
              <article
                key={pillar.num}
                className="rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#FBF7F1] dark:bg-[#1F1A16] p-7 space-y-3"
              >
                <span
                  dir="ltr"
                  className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                >
                  {pillar.num}
                </span>
                <h3 className="text-xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                  {isAr ? pillar.titleAr : pillar.titleEn}
                </h3>
                <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                  {isAr ? pillar.descAr : pillar.descEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </div>
  );
}
