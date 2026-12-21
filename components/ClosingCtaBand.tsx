'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { getActiveContacts } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { ActionLink } from '@/src/components/ui/ActionLink';
import { MediaSlot } from '@/src/components/media/MediaSlot';

export default function ClosingCtaBand() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const { lang, isAr } = useLanguage();
  const contacts = getActiveContacts();
  const copy = getCopy(lang);
  useLineReveal(scopeRef);

  return (
    <section
      ref={scopeRef}
      className="bg-[#1F1A16] text-[#F3EADD] border-t border-[#F3EADD]/14 page-gutter py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-8 space-y-6">
          <div data-line-reveal>
            <Eyebrow onDark>{copy.closing.eyebrow}</Eyebrow>
          </div>
          <h2 data-line-reveal className="heading-section text-[#F3EADD] max-w-2xl">
            {copy.closing.heading}
          </h2>
          <p data-line-reveal className="text-base sm:text-lg text-[#B8AEA3] max-w-xl leading-relaxed">
            {copy.closing.body}
          </p>

          <div data-line-reveal className="pt-4 flex flex-wrap items-center gap-4">
            <ActionLink href={getLocalizedPath('/contact', lang)} isAr={isAr} variant="primary">
              {copy.closing.cta}
            </ActionLink>
            <a
              href={contacts.landlineTel}
              dir="ltr"
              className="min-h-[48px] inline-flex items-center rounded-[12px] border border-[#F3EADD]/20 px-6 py-3 text-sm font-semibold tabular-nums text-[#F3EADD] hover:border-[#E8845C] transition-colors"
            >
              {contacts.landline}
            </a>
            <a
              href={contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center rounded-[12px] border border-[#F3EADD]/20 px-6 py-3 text-sm font-semibold text-[#F3EADD] hover:border-[#E8845C] transition-colors"
            >
              {copy.closing.whatsapp}
            </a>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-4">
          <div className="max-w-xs ms-auto">
            <MediaSlot id="closing-art" locale={lang} arch />
          </div>
        </div>
      </div>
    </section>
  );
}
