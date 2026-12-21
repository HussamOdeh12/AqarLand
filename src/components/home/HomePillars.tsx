'use client';

import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '@/lib/language-context';
import { PILLARS, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import {
  DESKTOP_MOTION_QUERY,
  ScrollTrigger,
  gsap,
  registerMotionPlugins,
} from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

const PILLAR_MEDIA_IDS: Record<string, string> = {
  'property-management': 'home-pillar-property',
  'construction-contracting': 'home-pillar-construction',
  'general-maintenance': 'home-pillar-maintenance',
};

export function HomePillars() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);

  useGSAP(
    () => {
      registerMotionPlugins();
      const track = trackRef.current;
      if (!track) return;
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION_QUERY, () => {
        const trigger = ScrollTrigger.create({
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        });
        return () => trigger.kill();
      });
      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [lang] }
  );

  const activePillar = PILLARS[activeIndex] ?? PILLARS[0];

  return (
    <div
      ref={trackRef}
      className="relative w-full lg:h-[200svh] bg-[#1F1A16]"
    >
      <section className="lg:sticky lg:top-0 bg-[#1F1A16] text-[#F3EADD] page-gutter py-20 lg:py-0 lg:h-[100svh] lg:overflow-hidden flex flex-col justify-center">
        <div className="mx-auto w-full max-w-[1440px] lg:pt-16 space-y-8 lg:space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-3">
              <Eyebrow onDark>{copy.home.pillarsEyebrow}</Eyebrow>
              <h2 className="heading-section text-[#F3EADD] max-w-[18ch]">
                {copy.home.pillarsHeading}
              </h2>
            </div>
            <ActionLink
              href={getLocalizedPath('/services', lang)}
              isAr={isAr}
              variant="ghost-on-dark"
            >
              {copy.home.pillarsCta}
            </ActionLink>
          </div>

          {/* Desktop sticky interactive view (zero layout shift, zero overlap) */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="border-t border-[#F3EADD]/14">
                {PILLARS.map((pillar, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className="w-full py-5 border-b border-[#F3EADD]/14 text-start flex items-center gap-5 group cursor-pointer"
                    >
                      <span
                        dir="ltr"
                        className={`text-sm font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-[#E8845C]' : 'text-[#B8AEA3]'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <span
                        className={`flex-1 text-2xl xl:text-[28px] font-medium tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#F3EADD]'
                            : 'text-[#B8AEA3] group-hover:text-[#F3EADD]'
                        }`}
                      >
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 transition-colors ${
                          isActive ? 'bg-[#E8845C]' : 'bg-transparent'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[190px] space-y-4">
                <p className="text-base text-[#B8AEA3] leading-relaxed max-w-lg">
                  {isAr ? activePillar.summaryAr : activePillar.summaryEn}
                </p>
                <ul className="space-y-1.5 text-sm text-[#F3EADD]/90">
                  {(isAr ? activePillar.highlightsAr : activePillar.highlightsEn).map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E8845C]"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <ActionLink
                    href={`${getLocalizedPath('/services', lang)}#${activePillar.anchorId}`}
                    isAr={isAr}
                    variant="ghost-on-dark"
                  >
                    {copy.home.pillarScopeLink}
                  </ActionLink>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-[520px] ms-auto">
                <MediaSlot
                  key={activePillar.id}
                  id={PILLAR_MEDIA_IDS[activePillar.id] ?? 'home-pillar-property'}
                  locale={lang}
                  arch
                  scrim
                  sizes="42vw"
                >
                  <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-4 text-xs font-medium text-[#F3EADD]">
                    <span dir="ltr" className="tabular-nums text-[#E8845C]">
                      {activePillar.number} / 03
                    </span>
                    <span>{isAr ? activePillar.titleAr : activePillar.titleEn}</span>
                  </div>
                </MediaSlot>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet unpinned stacked view */}
          <div className="grid grid-cols-1 gap-12 lg:hidden">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="space-y-5 border-t border-[#F3EADD]/14 pt-8"
              >
                <MediaSlot
                  id={PILLAR_MEDIA_IDS[pillar.id] ?? 'home-pillar-property'}
                  locale={lang}
                  sizes="94vw"
                />
                <div className="space-y-3">
                  <p dir="ltr" className="text-xs font-semibold tabular-nums text-[#E8845C]">
                    {pillar.number}
                  </p>
                  <h3 className="text-2xl font-medium text-[#F3EADD]">
                    {isAr ? pillar.titleAr : pillar.titleEn}
                  </h3>
                  <p className="text-sm text-[#B8AEA3] leading-relaxed">
                    {isAr ? pillar.summaryAr : pillar.summaryEn}
                  </p>
                  <ActionLink
                    href={`${getLocalizedPath('/services', lang)}#${pillar.anchorId}`}
                    isAr={isAr}
                    variant="ghost-on-dark"
                  >
                    {copy.home.pillarScopeLink}
                  </ActionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
