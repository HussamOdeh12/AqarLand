'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { DISCIPLINES, PILLARS, getLocalizedPath, type Locale } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { Eyebrow } from './Eyebrow';
import { gsap, MOTION_DURATIONS, MOTION_EASES, MOTION_STAGGER, prefersReducedMotion } from '@/src/lib/motion/core';

interface MegaMenuProps {
  activeMenu: 'services' | 'company' | null;
  lang: Locale;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, lang, onClose }: MegaMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const isAr = lang === 'ar';
  const copy = getCopy(lang);
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const panel = panelRef.current;
    if (!activeMenu || !panel || prefersReducedMotion()) return;
    const items = panel.querySelectorAll('[data-menu-item]');
    gsap.fromTo(
      panel,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: MOTION_DURATIONS.fast + 0.08, ease: MOTION_EASES.out }
    );
    gsap.fromTo(
      items,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: MOTION_DURATIONS.base, ease: MOTION_EASES.out, stagger: MOTION_STAGGER * 0.6 }
    );
  }, [activeMenu]);

  if (!activeMenu) return null;

  return (
    <div
      ref={panelRef}
      role="region"
      aria-label={activeMenu === 'services' ? copy.nav.servicesMenuTag : copy.nav.companyMenuTag}
      className="hidden xl:block mt-2 rounded-2xl glass-pill bg-[#FBF7F1]/92 dark:bg-[#1F1A16]/94 p-8 text-[#1F1A16] dark:text-[#F3EADD]"
    >
      {activeMenu === 'services' ? (
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-5 space-y-4 pe-6 border-e border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
            <Eyebrow>{copy.nav.servicesMenuTag}</Eyebrow>
            <ul className="space-y-2 pt-2">
              {PILLARS.map((pillar) => (
                <li key={pillar.id} data-menu-item>
                  <Link
                    href={`${getLocalizedPath('/services', lang)}#${pillar.anchorId}`}
                    onClick={onClose}
                    className="group flex items-baseline justify-between gap-4 py-2.5 border-b border-[#1F1A16]/10 dark:border-[#F3EADD]/10 hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]">
                        {pillar.number}
                      </span>
                      <span className="text-base font-medium">
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </span>
                    </span>
                    <ArrowIcon
                      className={`h-4 w-4 opacity-50 transition-transform duration-200 ${
                        isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2" data-menu-item>
              <Link
                href={getLocalizedPath('/services', lang)}
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] editorial-underline"
              >
                <span>{copy.nav.servicesOverview}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="col-span-7 grid grid-cols-2 gap-x-8 gap-y-4">
            {DISCIPLINES.map((disc) => (
              <Link
                key={disc.id}
                data-menu-item
                href={`${getLocalizedPath('/services', lang)}#${disc.anchorId}`}
                onClick={onClose}
                className="group py-2 space-y-1 border-b border-[#1F1A16]/10 dark:border-[#F3EADD]/10 hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C]">
                    {disc.number}
                  </span>
                  <span className="text-sm font-medium text-[#1F1A16] dark:text-[#F3EADD] group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C]">
                    {isAr ? disc.titleAr : disc.titleEn}
                  </span>
                </div>
                <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] line-clamp-1">
                  {isAr ? disc.shortDescAr : disc.shortDescEn}
                </p>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <Eyebrow>{copy.nav.companyMenuTag}</Eyebrow>
          </div>
          {[
            {
              href: getLocalizedPath('/about', lang),
              num: '01',
              title: isAr ? 'من نحن' : 'About Aqar Land',
              desc: copy.nav.aboutDesc,
            },
            {
              href: getLocalizedPath('/quality', lang),
              num: '02',
              title: isAr ? 'الجودة والمنهجية' : 'Quality & Approach',
              desc: copy.nav.qualityDesc,
            },
            {
              href: getLocalizedPath('/projects', lang),
              num: '03',
              title: isAr ? 'المشاريع' : 'Projects',
              desc: copy.nav.projectsDesc,
            },
            {
              href: getLocalizedPath('/contact', lang),
              num: '04',
              title: isAr ? 'اتصل بنا' : 'Contact',
              desc: copy.nav.contactDesc,
            },
          ].map((item) => (
            <Link
              key={item.num}
              data-menu-item
              href={item.href}
              onClick={onClose}
              className="group col-span-3 pt-4 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14 hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors space-y-2"
            >
              <span className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C] block">
                {item.num}
              </span>
              <span className="flex items-center justify-between text-base font-medium group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C]">
                <span>{item.title}</span>
                <ArrowIcon
                  className={`h-4 w-4 opacity-50 transition-transform duration-200 ${
                    isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                />
              </span>
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
