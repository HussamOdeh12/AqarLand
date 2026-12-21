'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';
import { NAV_ITEMS, PILLARS, getLocalizedPath } from '@/src/data/content';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { lang, isAr, getSwitchHref } = useLanguage();
  const contacts = getActiveContacts();

  return (
    <footer className="border-t border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Locale Toggle */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href={getLocalizedPath('/', lang)}
              className="inline-flex items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1793D4] rounded-md"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-6 items-end justify-center rounded-t-full rounded-b-sm bg-[#C2491D] dark:bg-[#E8845C] p-1"
              >
                <span className="h-3 w-2.5 rounded-t-full bg-[#FBF7F1] dark:bg-[#1F1A16]" />
              </span>
              <span className="flex items-baseline gap-2.5">
                <span className="text-xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                  {BRAND.displayEn}
                </span>
                <span className="font-arabic text-lg font-semibold text-[#8E3315] dark:text-[#E8845C]">
                  {BRAND.displayAr}
                </span>
              </span>
            </Link>

            <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed max-w-sm">
              {isAr
                ? 'شركة إماراتية تقدم خدمات المقاولات وإدارة العقارات وإدارة المشاريع والصيانة العامة في أبوظبي والإمارات.'
                : 'Emirati-owned contracting, property management, project management, and general maintenance across Abu Dhabi and the UAE.'}
            </p>

            <div className="inline-flex items-center rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#2B241E] p-1">
              <Link
                href={getSwitchHref('en')}
                className={`min-h-[36px] inline-flex items-center px-3 text-xs font-semibold rounded-lg transition-colors ${
                  !isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                EN
              </Link>
              <Link
                href={getSwitchHref('ar')}
                className={`min-h-[36px] inline-flex items-center px-3 text-xs font-semibold rounded-lg font-arabic transition-colors ${
                  isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                العربية
              </Link>
            </div>
          </div>

          {/* Col 2: Services / Pillars */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'ركائز أعمالنا' : 'Our Three Pillars'}
            </h3>
            <ul className="space-y-3 text-sm">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`${getLocalizedPath('/services', lang)}#${pillar.anchorId}`}
                    className="inline-flex items-center gap-2 text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                      {pillar.number}
                    </span>
                    <span>{isAr ? pillar.titleAr : pillar.titleEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'روابط الموقع' : 'Navigation'}
            </h3>
            <ul className="space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={getLocalizedPath(item.path, lang)}
                    className="text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                  >
                    {isAr ? item.labelAr : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'التواصل والمقر' : 'Abu Dhabi Office'}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-[#6B6057] dark:text-[#C2B5A6]">
                <MapPin className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C] shrink-0 mt-1" strokeWidth={1.75} />
                <span>{isAr ? contacts.addressAr : contacts.addressEn}</span>
              </div>

              <div>
                <a
                  href={contacts.landlineTel}
                  className="inline-flex items-center gap-2.5 text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C] shrink-0" strokeWidth={1.75} />
                  <span dir="ltr" className="tabular-nums">
                    {contacts.landline}
                  </span>
                </a>
              </div>

              <div>
                <a
                  href={contacts.mobileTel}
                  className="inline-flex items-center gap-2.5 text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C] shrink-0" strokeWidth={1.75} />
                  <span dir="ltr" className="tabular-nums">
                    {contacts.mobile}
                  </span>
                </a>
              </div>

              <div>
                <a
                  href={contacts.emailMailto}
                  className="inline-flex items-center gap-2.5 text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C] shrink-0" strokeWidth={1.75} />
                  <span>{contacts.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single Legal Copyright Line */}
      <div className="border-t border-[#E3D7C7] dark:border-[#3D332B]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 lg:px-10 text-xs text-[#6B6057] dark:text-[#C2B5A6]">
          <p className="text-center sm:text-start">
            {isAr
              ? `© ${new Date().getFullYear()} ${BRAND.legalAr}. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} ${BRAND.legalEn} All rights reserved.`}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href={getLocalizedPath('/privacy-policy', lang)}
              className="hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
            >
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href={getLocalizedPath('/terms-conditions', lang)}
              className="hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
            >
              {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
