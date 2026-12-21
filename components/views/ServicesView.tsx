'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { getActiveContacts } from '@/src/config/brand';
import { DISCIPLINES, PILLARS, getLocalizedPath } from '@/src/data/content';
import ClosingCtaBand from '@/components/ClosingCtaBand';
import { ArrowRight, ArrowLeft, Phone, Building2, HardHat, Wrench } from 'lucide-react';

export default function ServicesView() {
  const { lang, isAr } = useLanguage();
  const contacts = getActiveContacts();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const pillarIcons = {
    'property-management': Building2,
    'construction-contracting': HardHat,
    'general-maintenance': Wrench,
  } as const;

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* Header Band */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-24 pattern-blueprint">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'الخدمات والاختصاصات • أبوظبي، الإمارات' : 'Services & Disciplines · Abu Dhabi, UAE'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-tight text-balance">
              {isAr
                ? 'إدارة العقارات، البناء والمقاولات، والصيانة العامة'
                : 'Property Management, Construction & Contracting, and General Maintenance'}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'تعمل عقار لاند عبر ثلاث ركائز رئيسية تضم التخصصات الهندسية والتنفيذية المعتمدة لدعم المشاريع السكنية والتجارية في أبوظبي.'
                : 'Aqar Land operates across three core service pillars encompassing six technical disciplines for residential and commercial properties in Abu Dhabi.'}
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Quick Jump Strip */}
      <section className="sticky top-20 z-30 border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#FBF7F1]/95 dark:bg-[#1F1A16]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-3.5 space-y-2.5">
          <div className="overflow-x-auto">
            <div className="flex items-center gap-3 min-w-max">
              {PILLARS.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.anchorId}`}
                  className="min-h-[38px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-3.5 py-1.5 text-xs font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors whitespace-nowrap"
                >
                  <span className="text-[#8E3315] dark:text-[#E8845C] tabular-nums">{p.number}</span>
                  <span>{isAr ? p.titleAr : p.titleEn}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex flex-wrap items-center gap-x-5 gap-y-1 pt-2 border-t border-[#E3D7C7]/60 dark:border-[#3D332B]/60">
            {DISCIPLINES.map((d) => (
              <a
                key={d.id}
                href={`#${d.anchorId}`}
                className="text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors whitespace-nowrap py-0.5"
              >
                <span className="tabular-nums font-semibold text-[#8E3315] dark:text-[#E8845C]">{d.number}</span>{' '}
                <span>{isAr ? d.titleAr : d.titleEn}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Pillar Sections */}
      <section className="divide-y divide-[#E3D7C7] dark:divide-[#3D332B]">
        {PILLARS.map((pillar) => {
          const Icon = pillarIcons[pillar.id as keyof typeof pillarIcons] || Building2;
          const pillarDisciplines = DISCIPLINES.filter((d) => pillar.disciplineIds.includes(d.id));

          return (
            <div key={pillar.id} id={pillar.anchorId} className="py-16 lg:py-24 scroll-mt-48">
              <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-14">
                {/* Pillar Summary Card */}
                <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C2491D]/10 dark:bg-[#E8845C]/15 text-[#8E3315] dark:text-[#E8845C]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] tabular-nums block">
                          {isAr ? `الركيزة ${pillar.number}` : `Pillar ${pillar.number}`}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                          {isAr ? pillar.titleAr : pillar.titleEn}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                      {isAr ? pillar.summaryAr : pillar.summaryEn}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <ul className="grid grid-cols-1 gap-3">
                      {(isAr ? pillar.highlightsAr : pillar.highlightsEn).map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm sm:text-base text-[#1F1A16] dark:text-[#F3EADD]"
                        >
                          <span className="mt-2.5 h-2 w-2 rounded-full bg-[#C2491D] dark:bg-[#E8845C] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {pillarDisciplines.length === 0 && (
                      <div className="pt-4">
                        <Link
                          href={getLocalizedPath('/contact', lang)}
                          className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
                        >
                          <span>{isAr ? 'استشارة إدارة العقارات' : 'Discuss Property Management'}</span>
                          <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* Detailed Discipline Cards with Legacy Anchors (#01-general-contracting .. #06-project-execution) */}
                {pillarDisciplines.length > 0 && (
                  <div className="space-y-12">
                    {pillarDisciplines.map((service, index) => {
                      const isReversed = index % 2 === 1;
                      return (
                        <article
                          key={service.id}
                          id={service.anchorId}
                          className="scroll-mt-48 rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-7 sm:p-10"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            <div
                              className={`lg:col-span-7 space-y-5 ${
                                isReversed ? 'lg:order-2' : ''
                              }`}
                            >
                              <div className="flex items-center gap-3 text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                                <span className="tabular-nums text-base">{service.number}</span>
                                <span aria-hidden="true">·</span>
                                <span>{isAr ? pillar.titleAr : pillar.titleEn}</span>
                              </div>

                              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                                {isAr ? service.titleAr : service.titleEn}
                              </h3>

                              <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                                {isAr ? service.fullDescAr : service.fullDescEn}
                              </p>

                              <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] space-y-3">
                                <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                                  {isAr ? 'نطاق الأعمال والإمكانات:' : 'Scope & Capabilities:'}
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  {(isAr ? service.featuresAr : service.featuresEn).map((feat, fIdx) => (
                                    <li
                                      key={fIdx}
                                      className="flex items-start gap-2.5 text-sm text-[#1F1A16] dark:text-[#F3EADD]"
                                    >
                                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C2491D] dark:bg-[#E8845C] shrink-0" />
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="pt-4 flex flex-wrap items-center gap-3">
                                <Link
                                  href={`${getLocalizedPath('/contact', lang)}?service=${service.slug}`}
                                  className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
                                >
                                  <span>{isAr ? 'استشارة هذه الخدمة' : 'Request Consultation'}</span>
                                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                                </Link>
                                <a
                                  href={contacts.landlineTel}
                                  className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] px-5 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] transition-colors"
                                >
                                  <Phone className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
                                  <span dir="ltr" className="tabular-nums">
                                    {contacts.landline}
                                  </span>
                                </a>
                              </div>
                            </div>

                            <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}>
                              <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E] p-3">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#2B241E]">
                                  <Image
                                    src={service.imageUrl}
                                    alt={isAr ? service.altAr : service.altEn}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      <ClosingCtaBand />
    </div>
  );
}
