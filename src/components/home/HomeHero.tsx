'use client';

import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '@/lib/language-context';
import { BRAND } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import {
  DESKTOP_MOTION_QUERY,
  getDirectionalSign,
  gsap,
  registerMotionPlugins,
  useLineReveal,
} from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

export function HomeHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);

  useLineReveal(trackRef, '[data-hero-line]', { immediate: true, delay: 0.08 });

  useGSAP(
    () => {
      registerMotionPlugins();
      const track = trackRef.current;
      if (!track) return;
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION_QUERY, () => {
        const dirSign = getDirectionalSign(isAr);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        tl.to(
          '[data-hero-copy]',
          {
            yPercent: -8,
            opacity: 0.45,
            ease: 'none',
          },
          0
        )
          .to(
            '[data-hero-arch]',
            {
              scale: 1.05,
              xPercent: dirSign * -2.5,
              yPercent: -3,
              ease: 'none',
            },
            0
          )
          .to(
            '[data-hero-progress]',
            {
              scaleX: 1,
              ease: 'none',
            },
            0
          );
      });
      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [isAr, lang] }
  );

  return (
    <div
      ref={trackRef}
      className="relative w-full lg:h-[165svh] bg-[#FBF7F1] dark:bg-[#1F1A16] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14"
    >
      <section className="lg:sticky lg:top-0 min-h-[100svh] lg:h-[100svh] w-full flex flex-col justify-between bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD] pt-28 sm:pt-32 lg:pt-28 pb-10 lg:pb-12 page-gutter overflow-x-clip">
        <div className="mx-auto w-full max-w-[1440px] flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Start Column: Headline, Subtitle, CTAs */}
          <div
            data-hero-copy
            className="lg:col-span-7 xl:col-span-8 flex flex-col items-start gap-6 lg:gap-8"
          >
            <div data-hero-line>
              <Eyebrow>{isAr ? BRAND.locationAr : BRAND.locationEn}</Eyebrow>
            </div>

            <h1
              data-hero-line
              className="display-hero text-[#1F1A16] dark:text-[#F3EADD] max-w-[14ch]"
            >
              {copy.home.heroHeadline}
            </h1>

            <p
              data-hero-line
              className="text-base sm:text-lg lg:text-xl text-[#6B6057] dark:text-[#B8AEA3] max-w-2xl text-balance leading-relaxed"
            >
              {copy.home.heroSubtitle}
            </p>

            <div data-hero-line className="flex flex-wrap items-center gap-4 pt-2">
              <ActionLink href={getLocalizedPath('/contact', lang)} isAr={isAr} variant="primary">
                {copy.home.heroPrimaryCta}
              </ActionLink>
              <ActionLink href={getLocalizedPath('/projects', lang)} isAr={isAr} variant="secondary">
                {copy.home.heroSecondaryCta}
              </ActionLink>
            </div>
          </div>

          {/* End Column: Signature Arch Frame */}
          <div className="lg:col-span-5 xl:col-span-4 w-full">
            <div
              data-hero-arch
              className="mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px] lg:ms-auto lg:me-0"
            >
              <MediaSlot
                id="home-hero-arch"
                locale={lang}
                arch
                scrim
                priority
                sizes="(max-width: 1024px) 92vw, 35vw"
              >
                <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-4 text-[12px] font-medium text-[#F3EADD]">
                  <span>{copy.home.heroCaptionLeft}</span>
                  <span className="text-[#E8845C]">{copy.home.heroCaptionRight}</span>
                </div>
              </MediaSlot>
            </div>
          </div>
        </div>

        {/* Bottom Caption & Progress Line */}
        <div className="mx-auto w-full max-w-[1440px] pt-8 lg:pt-10">
          <div className="relative h-px w-full bg-[#1F1A16]/14 dark:bg-[#F3EADD]/14 overflow-hidden mb-5">
            <div
              data-hero-progress
              className={`absolute inset-0 bg-[#C2491D] dark:bg-[#E8845C] scale-x-0 ${
                isAr ? 'origin-right' : 'origin-left'
              }`}
            />
          </div>

          <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#6B6057] dark:text-[#B8AEA3]">
            <span className="inline-flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-[#8E3315] dark:text-[#E8845C]" strokeWidth={1.75} />
              <span>{copy.home.scrollCue}</span>
            </span>
            <span className="tabular-nums" dir="ltr">
              01 — {isAr ? BRAND.displayAr : BRAND.displayEn}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
