'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { DISCIPLINES, PILLARS, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

const DISCIPLINE_MEDIA: Record<string, string> = {
  'general-contracting': 'service-general-contracting',
  'building-maintenance': 'service-building-maintenance',
  'support-services': 'service-support-services',
  'project-management': 'service-project-management',
  'design-structural-analysis': 'service-design-structural',
  'project-execution': 'service-project-execution',
};

const PILLAR_MEDIA: Record<string, string> = {
  'property-management': 'home-pillar-property',
  'construction-contracting': 'home-pillar-construction',
  'general-maintenance': 'home-pillar-maintenance',
};

interface IndexEntry {
  key: string;
  num: string;
  kind: 'pillar' | 'discipline';
  title: string;
  desc: string;
  href: string;
  mediaId: string;
}

export function ServiceIndex() {
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);

  const entries: IndexEntry[] = [
    ...PILLARS.map((p) => ({
      key: `pillar-${p.id}`,
      num: p.number,
      kind: 'pillar' as const,
      title: isAr ? p.titleAr : p.titleEn,
      desc: isAr ? p.summaryAr : p.summaryEn,
      href: `#${p.anchorId}`,
      mediaId: PILLAR_MEDIA[p.id] ?? 'home-pillar-property',
    })),
    ...DISCIPLINES.map((d) => ({
      key: `disc-${d.id}`,
      num: d.number,
      kind: 'discipline' as const,
      title: isAr ? d.titleAr : d.titleEn,
      desc: isAr ? d.shortDescAr : d.shortDescEn,
      href: `#${d.anchorId}`,
      mediaId: DISCIPLINE_MEDIA[d.id] ?? 'service-general-contracting',
    })),
  ];

  const [activeKey, setActiveKey] = useState(entries[0].key);
  const active = entries.find((e) => e.key === activeKey) ?? entries[0];

  return (
    <section className="bg-[#1F1A16] text-[#F3EADD] page-gutter py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <Eyebrow onDark>{copy.services.indexEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#F3EADD]">{copy.services.indexHeading}</h2>
          </div>
          <p className="text-xs text-[#B8AEA3]">
            {copy.services.jumpPillars} (03) · {copy.services.jumpDisciplines} (06)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 border-t border-[#F3EADD]/14">
            {entries.map((entry) => {
              const isActive = entry.key === active.key;
              return (
                <a
                  key={entry.key}
                  href={entry.href}
                  onMouseEnter={() => setActiveKey(entry.key)}
                  onFocus={() => setActiveKey(entry.key)}
                  className={`flex items-baseline justify-between gap-4 py-4 border-b border-[#F3EADD]/14 transition-colors ${
                    isActive
                      ? 'text-[#F3EADD]'
                      : 'text-[#B8AEA3] hover:text-[#F3EADD]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      dir="ltr"
                      className={`text-xs font-semibold tabular-nums shrink-0 ${
                        isActive ? 'text-[#E8845C]' : 'text-[#B8AEA3]/70'
                      }`}
                    >
                      {entry.kind === 'pillar' ? `P${entry.num}` : entry.num}
                    </span>
                    <span className="text-lg sm:text-2xl font-medium truncate">
                      {entry.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 self-center transition-colors ${
                      isActive ? 'bg-[#E8845C]' : 'bg-transparent'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <MediaSlot
              key={active.mediaId + active.key}
              id={active.mediaId}
              locale={lang}
              arch
              sizes="(max-width: 1024px) 94vw, 38vw"
            />
            <p className="text-sm sm:text-base text-[#B8AEA3] leading-relaxed">
              {active.desc}
            </p>
            <ActionLink
              href={`${getLocalizedPath('/services', lang)}${active.href}`}
              isAr={isAr}
              variant="ghost-on-dark"
            >
              {copy.services.scopeLabel}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
