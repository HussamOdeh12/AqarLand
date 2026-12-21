'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';
import { NAV_ITEMS, PILLARS, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { Logo } from '@/src/components/ui/Logo';
import { Eyebrow } from '@/src/components/ui/Eyebrow';

export default function Footer() {
  const { lang, isAr, getSwitchHref } = useLanguage();
  const contacts = getActiveContacts();
  const copy = getCopy(lang);

  return (
    <footer className="bg-[#1F1A16] text-[#F3EADD] border-t border-[#F3EADD]/14">
      <div className="page-gutter py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href={getLocalizedPath('/', lang)} className="inline-block rounded-md">
              <Logo onDark />
            </Link>

            <p className="text-sm text-[#B8AEA3] leading-relaxed max-w-sm">{copy.footer.summary}</p>

            <div className="inline-flex items-center rounded-[12px] border border-[#F3EADD]/16 bg-[#2B241E] p-1">
              <Link
                href={getSwitchHref('en')}
                className={`min-h-[38px] inline-flex items-center px-3 text-xs font-semibold rounded-[8px] transition-colors ${
                  !isAr ? 'bg-[#C2491D] text-white' : 'text-[#F3EADD] hover:text-[#E8845C]'
                }`}
              >
                EN
              </Link>
              <Link
                href={getSwitchHref('ar')}
                className={`min-h-[38px] inline-flex items-center px-3 text-xs font-semibold rounded-[8px] font-arabic transition-colors ${
                  isAr ? 'bg-[#C2491D] text-white' : 'text-[#F3EADD] hover:text-[#E8845C]'
                }`}
              >
                العربية
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <Eyebrow onDark>{copy.footer.pillarsHeading}</Eyebrow>
            <ul className="space-y-3 text-sm">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`${getLocalizedPath('/services', lang)}#${pillar.anchorId}`}
                    className="inline-flex items-baseline gap-2.5 text-[#F3EADD] hover:text-[#E8845C] editorial-underline transition-colors"
                  >
                    <span className="text-xs font-medium tabular-nums text-[#E8845C]">
                      {pillar.number}
                    </span>
                    <span>{isAr ? pillar.titleAr : pillar.titleEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <Eyebrow onDark>{copy.footer.navHeading}</Eyebrow>
            <ul className="space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={getLocalizedPath(item.path, lang)}
                    className="text-[#F3EADD] hover:text-[#E8845C] editorial-underline transition-colors"
                  >
                    {isAr ? item.labelAr : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <Eyebrow onDark>{copy.footer.officeHeading}</Eyebrow>
            <div className="space-y-3 text-sm">
              <p className="text-[#B8AEA3]">{isAr ? contacts.addressAr : contacts.addressEn}</p>
              <p>
                <a
                  href={contacts.landlineTel}
                  dir="ltr"
                  className="tabular-nums text-[#F3EADD] hover:text-[#E8845C] editorial-underline"
                >
                  {contacts.landline}
                </a>
              </p>
              <p>
                <a
                  href={contacts.mobileTel}
                  dir="ltr"
                  className="tabular-nums text-[#F3EADD] hover:text-[#E8845C] editorial-underline"
                >
                  {contacts.mobile}
                </a>
              </p>
              <p>
                <a
                  href={contacts.emailMailto}
                  className="text-[#F3EADD] hover:text-[#E8845C] editorial-underline"
                >
                  {contacts.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#F3EADD]/14 page-gutter">
        <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs text-[#B8AEA3]">
          <p className="text-center sm:text-start">
            {isAr
              ? `© ${new Date().getFullYear()} ${BRAND.legalAr}. ${copy.footer.rights}`
              : `© ${new Date().getFullYear()} ${BRAND.legalEn} ${copy.footer.rights}`}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={getLocalizedPath('/privacy-policy', lang)}
              className="hover:text-[#E8845C] transition-colors"
            >
              {copy.footer.privacy}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href={getLocalizedPath('/terms-conditions', lang)}
              className="hover:text-[#E8845C] transition-colors"
            >
              {copy.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
