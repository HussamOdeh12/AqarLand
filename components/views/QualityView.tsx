'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { PROCESS_STEPS, QUALITY_PRINCIPLES, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';
import ClosingCtaBand from '@/components/ClosingCtaBand';

export default function QualityView() {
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
      {/* Hero */}
      <section className="pt-32 sm:pt-36 pb-16 lg:pb-24 page-gutter border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <div data-line-reveal>
            <Eyebrow>{copy.quality.eyebrow}</Eyebrow>
          </div>
          <h1
            data-line-reveal
            className="display-hero text-[#1F1A16] dark:text-[#F3EADD] max-w-[16ch]"
          >
            {copy.quality.heading}
          </h1>
          <p
            data-line-reveal
            className="text-base sm:text-lg lg:text-xl text-[#6B6057] dark:text-[#B8AEA3] max-w-2xl leading-relaxed"
          >
            {copy.quality.subtitle}
          </p>
        </div>
      </section>

      {/* 3-Step Delivery Sequence */}
      <section className="bg-[#F3EADD] dark:bg-[#2B241E] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="space-y-3">
            <Eyebrow>{copy.quality.processEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.quality.processHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.num}
                className="flex flex-col justify-between gap-8 rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#FBF7F1] dark:bg-[#1F1A16] p-7 lg:p-8"
              >
                <span
                  dir="ltr"
                  className="text-4xl font-light tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                >
                  {step.num}
                </span>
                <div className="space-y-3">
                  <h3 className="text-xl lg:text-2xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Six Quality Principles Hairline List */}
      <section className="border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="space-y-3">
            <Eyebrow>{copy.quality.principlesEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.quality.principlesHeading}
            </h2>
          </div>

          <div>
            <Hairline />
            {QUALITY_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 items-baseline"
              >
                <span
                  dir="ltr"
                  className="md:col-span-1 text-sm font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]"
                >
                  {item.num}
                </span>
                <h3 className="md:col-span-5 text-xl sm:text-2xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Site Supervision MediaSlot */}
      <section className="bg-[#1F1A16] text-[#F3EADD] page-gutter py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Eyebrow onDark>{copy.quality.supervisionEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#F3EADD]">
              {copy.quality.supervisionHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#B8AEA3] leading-relaxed">
              {copy.quality.supervisionBody}
            </p>
            <ActionLink href={getLocalizedPath('/contact', lang)} isAr={isAr} variant="primary">
              {copy.quality.supervisionCta}
            </ActionLink>
          </div>

          <div className="lg:col-span-7" data-image-reveal>
            <MediaSlot
              id="quality-supervision"
              locale={lang}
              scrim
              sizes="(max-width: 1024px) 94vw, 55vw"
            >
              <div className="absolute inset-x-6 bottom-5 flex items-center justify-between text-xs font-medium text-[#F3EADD]">
                <span>{copy.quality.captionLeft}</span>
                <span className="text-[#E8845C]">{copy.quality.captionRight}</span>
              </div>
            </MediaSlot>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </div>
  );
}
