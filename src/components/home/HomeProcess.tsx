'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { PROCESS_STEPS } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';

export function HomeProcess() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  useLineReveal(scopeRef);

  return (
    <section
      ref={scopeRef}
      className="relative z-10 bg-[#FBF7F1] dark:bg-[#1F1A16] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-14">
        <div className="space-y-4">
          <div data-line-reveal>
            <Eyebrow>{copy.home.processEyebrow}</Eyebrow>
          </div>
          <h2
            data-line-reveal
            className="heading-section text-[#1F1A16] dark:text-[#F3EADD] max-w-[20ch]"
          >
            {copy.home.processHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.num}
              data-line-reveal
              className="flex flex-col justify-between gap-8 rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD]/65 dark:bg-[#2B241E] p-7 lg:p-8"
            >
              <span
                dir="ltr"
                className="text-4xl font-light tabular-nums text-[#8E3315] dark:text-[#E8845C]"
              >
                {step.num}
              </span>
              <div className="space-y-3">
                <h3 className="text-xl lg:text-2xl font-medium text-[#1F1A16] dark:text-[#F3EADD] leading-snug">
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
  );
}
