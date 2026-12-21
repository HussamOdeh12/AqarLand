'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';
import {
  CORE_VALUES,
  MISSION_STATEMENT,
  OWNERSHIP_STATEMENT,
  VISION_STATEMENT,
  getLocalizedPath,
} from '@/src/data/content';
import ClosingCtaBand from '@/components/ClosingCtaBand';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function AboutView() {
  const { lang, isAr } = useLanguage();
  const contacts = getActiveContacts();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* 1. Corporate Profile Header */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-24 pattern-brick">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'ملف المؤسسة • أبوظبي، الإمارات' : 'Corporate Profile · Abu Dhabi, UAE'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-tight text-balance">
              {isAr ? 'عن عقار لاند' : 'About Aqar Land'}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'مؤسسة إماراتية مملوكة بالكامل لمواطني دولة الإمارات، تعمل في المقاولات وإدارة المشاريع وإدارة العقارات والصيانة العامة في أبوظبي.'
                : 'A 100% Emirati-owned enterprise in Abu Dhabi delivering contracting, project management, property management, and general maintenance.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Emirati Ownership & Corporate Narrative */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {isAr ? 'الملكية والقيادة الوطنية' : 'Identity & Ownership'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
                {isAr ? OWNERSHIP_STATEMENT.headingAr : OWNERSHIP_STATEMENT.headingEn}
              </h2>
              <p className="text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                {isAr ? OWNERSHIP_STATEMENT.bodyAr : OWNERSHIP_STATEMENT.bodyEn}
              </p>

              {/* Legal Entity Info Box (Permitted on About page) */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E] p-5 space-y-1.5">
                  <span className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] block">
                    {isAr ? 'الاسم القانوني المسجل' : 'Registered Legal Entity'}
                  </span>
                  <p className="text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    {BRAND.legalEn}
                  </p>
                  <p className="font-arabic text-sm text-[#6B6057] dark:text-[#C2B5A6]">
                    {BRAND.legalAr}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E] p-5 space-y-1.5">
                  <span className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] block">
                    {isAr ? 'المقر الرئيسي' : 'Headquarters'}
                  </span>
                  <p className="text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    {isAr ? contacts.addressAr : contacts.addressEn}
                  </p>
                  <p className="text-xs text-[#6B6057] dark:text-[#C2B5A6] tabular-nums" dir="ltr">
                    {contacts.landline}
                  </p>
                </div>
              </div>
            </div>

            {/* Arch Photo */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md lg:max-w-none rounded-t-[240px] rounded-b-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[228px] rounded-b-xl bg-[#2B241E]">
                  <Image
                    src="/images/about/about-hq.jpg"
                    alt={
                      isAr
                        ? 'مباني ومشاريع عقار لاند في أبوظبي'
                        : 'Aqar Land contracting operations in Abu Dhabi, UAE'
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#6B6057] dark:text-[#C2B5A6]">
                  <span>{isAr ? 'أبوظبي، الإمارات' : 'Abu Dhabi, UAE'}</span>
                  <span>{isAr ? 'ملكية إماراتية 100%' : '100% Emirati-owned'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/45 dark:bg-[#2B241E]/40 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-8 lg:p-10 space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'رؤيتنا' : 'Our Vision'}
            </p>
            <h3 className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'عقارات تبقى إرثاً مستداماً' : 'Building properties that endure'}
            </h3>
            <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr ? VISION_STATEMENT.ar : VISION_STATEMENT.en}
            </p>
          </div>

          <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-8 lg:p-10 space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'رسالتنا' : 'Our Mission'}
            </p>
            <h3 className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'الكفاءة والجودة والالتزام بالمواعيد' : 'Cost-effectiveness, efficiency, and quality'}
            </h3>
            <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr ? MISSION_STATEMENT.ar : MISSION_STATEMENT.en}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'القيم الأساسية' : 'Core Principles'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'المبادئ التي توجه أعمالنا اليومية' : 'How we manage sites and client commitments'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.num}
                className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/75 p-7 space-y-3"
              >
                <span className="text-sm font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums block">
                  {val.num}
                </span>
                <h3 className="text-lg font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                  {isAr ? val.titleAr : val.titleEn}
                </h3>
                <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                  {isAr ? val.descAr : val.descEn}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={getLocalizedPath('/quality', lang)}
              className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-6 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D]"
            >
              <span>{isAr ? 'استعراض منهجية الجودة' : 'Explore Quality & Approach'}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </div>
  );
}
