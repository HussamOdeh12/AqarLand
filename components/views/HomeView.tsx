'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { PROJECT_PHOTOS_ARE_ACTUAL } from '@/src/config/brand';
import {
  MISSION_PILLARS,
  OWNERSHIP_STATEMENT,
  PILLARS,
  PROCESS_STEPS,
  VISION_STATEMENT,
  getLocalizedPath,
} from '@/src/data/content';
import { PROJECTS, computeProjectStats, formatAedAmount } from '@/src/data/projects';
import { CountUpNumber, RevealBlock } from '@/components/MotionPrimitives';
import ClosingCtaBand from '@/components/ClosingCtaBand';
import { ArrowRight, ArrowLeft, Building2, HardHat, Wrench } from 'lucide-react';

export default function HomeView() {
  const { lang, isAr } = useLanguage();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const stats = computeProjectStats(PROJECTS);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  const pillarIcons = {
    'property-management': Building2,
    'construction-contracting': HardHat,
    'general-maintenance': Wrench,
  } as const;

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* 1. Asymmetric Hero Band */}
      <section className="relative border-b border-[#E3D7C7] dark:border-[#3D332B] pattern-brick overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-7">
              <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {isAr ? OWNERSHIP_STATEMENT.eyebrowAr : OWNERSHIP_STATEMENT.eyebrowEn}
              </p>

              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-[1.15] text-balance max-w-2xl">
                {isAr ? 'نبني ليدوم، ونُدير بعناية' : 'Built to endure, managed with care'}
              </h1>

              <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed max-w-xl">
                {isAr
                  ? 'شركة إماراتية متخصصة في المقاولات وإدارة المشاريع والصيانة العامة في أبوظبي.'
                  : 'Emirati-owned contracting, project management and general maintenance in Abu Dhabi.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={getLocalizedPath('/contact', lang)}
                  className="min-h-[48px] inline-flex items-center gap-2.5 rounded-xl bg-[#C2491D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-2"
                >
                  <span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </Link>

                <Link
                  href={getLocalizedPath('/projects', lang)}
                  className="min-h-[48px] inline-flex items-center gap-2.5 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-7 py-3.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
                >
                  <span>{isAr ? 'استعراض المشاريع' : 'View Projects'}</span>
                </Link>
              </div>
            </div>

            {/* Arch-masked Hero Photo */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md lg:max-w-none rounded-t-[240px] rounded-b-2xl border border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[228px] rounded-b-xl bg-[#2B241E]">
                  <Image
                    src="/images/hero/aqar-land-hero.jpg"
                    alt={
                      isAr
                        ? 'مشروع سكني في أبوظبي بإدارة وتنفيذ عقار لاند'
                        : 'Residential villa development in Abu Dhabi delivered by Aqar Land'
                    }
                    fill
                    priority
                    sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) 448px, 460px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#6B6057] dark:text-[#C2B5A6]">
                  <span>{isAr ? 'أبوظبي، الإمارات' : 'Abu Dhabi, UAE'}</span>
                  <span>{isAr ? 'مقاولات وصيانة عامة' : 'Contracting & Care'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Credibility Strip (4 Computed Tiles) */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-6 space-y-1.5">
              <p className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD] tabular-nums">
                {isAr ? '100% إماراتية' : '100% Emirati-owned'}
              </p>
              <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'ملكية كاملة وإدارة وطنية' : 'Owned & led by UAE nationals'}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-6 space-y-1.5">
              <p className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD] tabular-nums">
                <CountUpNumber target={stats.totalCount} />{' '}
                <span>{isAr ? 'مشاريع' : 'projects'}</span>
              </p>
              <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'مشاريع سكنية وتعديلات موثقة' : 'Documented villas & redesigns'}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-6 space-y-1.5">
              <p className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD] tabular-nums">
                {isAr
                  ? `${stats.completedCount} مكتملة، ${stats.inProgressCount} قيد التنفيذ`
                  : `${stats.completedCount} completed, ${stats.inProgressCount} in progress`}
              </p>
              <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'متابعة حالة التنفيذ والتسليم' : 'Active site delivery tracking'}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-6 space-y-1.5">
              <p className="text-2xl font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums" dir="ltr">
                {stats.totalValueMillionsFormatted}
              </p>
              <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'إجمالي قيمة المشاريع المدرجة' : 'Combined listed project value (AED)'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Pillars Band */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {isAr ? 'ركائز العمل' : 'What We Do'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
                {isAr
                  ? 'ثلاث ركائز متكاملة لخدمة العقار والمشروع'
                  : 'Three pillars built around property lifecycle care'}
              </h2>
            </div>

            <Link
              href={getLocalizedPath('/services', lang)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline focus-visible:outline-2 focus-visible:outline-[#1793D4] rounded-md"
            >
              <span>{isAr ? 'استعراض كافة الخدمات' : 'Explore all services'}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[pillar.id as keyof typeof pillarIcons] || Building2;
              return (
                <RevealBlock key={pillar.id} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/45 dark:bg-[#2B241E]/80 p-8 flex flex-col justify-between gap-7">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C2491D]/10 dark:bg-[#E8845C]/15 text-[#8E3315] dark:text-[#E8845C]">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <span className="text-sm font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                          {pillar.number}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </h3>

                      <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                        {isAr ? pillar.summaryAr : pillar.summaryEn}
                      </p>

                      <ul className="space-y-2.5 pt-2 border-t border-[#E3D7C7] dark:border-[#3D332B]">
                        {(isAr ? pillar.highlightsAr : pillar.highlightsEn).map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-[#1F1A16] dark:text-[#F3EADD]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C2491D] dark:bg-[#E8845C] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Link
                        href={`${getLocalizedPath('/services', lang)}#${pillar.anchorId}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline focus-visible:outline-2 focus-visible:outline-[#1793D4] rounded-md"
                      >
                        <span>{isAr ? 'التفاصيل' : 'View pillar scope'}</span>
                        <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 3-Step Process Strip */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E]/50 py-20 lg:py-24 pattern-blueprint">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'آلية التنفيذ' : 'Our Process'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
              {isAr
                ? 'مسار عمل واضح من التخطيط حتى التنفيذ'
                : 'Structured delivery from engineering review to construction start'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PROCESS_STEPS.map((step, idx) => (
              <RevealBlock key={step.num} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                      {step.num}
                    </span>
                    <span className="h-px flex-1 mx-4 bg-[#E3D7C7] dark:bg-[#3D332B]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects Band */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {isAr ? 'أعمال مختارة' : 'Selected Projects'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
                {isAr ? 'مشاريع سكنية موثقة' : 'Documented residential villa works'}
              </h2>
            </div>

            <Link
              href={getLocalizedPath('/projects', lang)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline focus-visible:outline-2 focus-visible:outline-[#1793D4] rounded-md"
            >
              <span>{isAr ? 'عرض جميع المشاريع' : 'View all 8 projects'}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((proj, idx) => (
              <RevealBlock key={proj.id} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/40 dark:bg-[#2B241E]/80 overflow-hidden flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-[#2B241E]">
                    <Image
                      src={proj.imageUrl}
                      alt={isAr ? proj.altAr : proj.altEn}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  {!PROJECT_PHOTOS_ARE_ACTUAL && (
                    <p className="px-6 pt-3 text-[11px] text-[#6B6057] dark:text-[#C2B5A6]">
                      {isAr ? 'صورة توضيحية' : 'Illustrative image'}
                    </p>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                        <span
                          className={
                            proj.status === 'completed'
                              ? 'font-semibold text-[#1F1A16] dark:text-[#F3EADD]'
                              : 'font-semibold text-[#8E3315] dark:text-[#E8845C]'
                          }
                        >
                          {proj.status === 'completed'
                            ? isAr
                              ? 'مكتمل'
                              : 'Completed'
                            : isAr
                            ? 'قيد التنفيذ'
                            : 'In Progress'}
                        </span>
                        {proj.year && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{proj.year}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-lg font-semibold text-[#1F1A16] dark:text-[#F3EADD] leading-snug">
                        {isAr ? proj.titleAr : proj.titleEn}
                      </h3>

                      <p className="text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                        {isAr
                          ? `قيمة المشروع (درهم): ${formatAedAmount(proj.amountAed)}`
                          : `Project value (AED): ${formatAedAmount(proj.amountAed)}`}
                      </p>
                    </div>

                    <Link
                      href={getLocalizedPath('/projects', lang)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                    >
                      <span>{isAr ? 'استعراض التفاصيل' : 'Inspect scope'}</span>
                      <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Aqar Land Band */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {isAr ? 'لماذا عقار لاند' : 'Why Aqar Land'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
                {isAr
                  ? 'التزام واضح بالجودة والمواعيد والتكلفة'
                  : 'Balancing quality, cost-effectiveness, and agreed timelines'}
              </h2>
              <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                {isAr ? VISION_STATEMENT.ar : VISION_STATEMENT.en}
              </p>
              <div className="pt-2">
                <Link
                  href={getLocalizedPath('/about', lang)}
                  className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-6 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors"
                >
                  <span>{isAr ? 'عن المؤسسة' : 'About Aqar Land'}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {MISSION_PILLARS.map((item, idx) => (
                <RevealBlock key={item.num} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/75 p-7 space-y-3">
                    <span className="text-sm font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums block">
                      {item.num}
                    </span>
                    <h3 className="text-lg font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                      {isAr ? item.descAr : item.descEn}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing CTA */}
      <ClosingCtaBand />
    </div>
  );
}
