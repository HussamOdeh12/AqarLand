'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { PROCESS_STEPS, QUALITY_PRINCIPLES, getLocalizedPath } from '@/src/data/content';
import ClosingCtaBand from '@/components/ClosingCtaBand';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function QualityView() {
  const { lang, isAr } = useLanguage();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* 1. Header */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-24 pattern-blueprint">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'الجودة ومنهجية العمل • عقار لاند' : 'Quality & Approach · Aqar Land'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-tight text-balance">
              {isAr ? 'معايير الجودة والانضباط الميداني' : 'Quality Standards & Project Delivery Process'}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'منهجية عملية توازن بين الجودة والتكلفة والالتزام بالمعايير المحلية واللوائح المعمول بها في أبوظبي.'
                : 'A practical framework balancing engineering standards, cost control, safety, and schedule discipline across Abu Dhabi.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Three-Step Process */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'تسلسل العمل' : 'Delivery Sequence'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'من التصميم حتى بدء التنفيذ الإنشائي' : 'From Structural Review to Site Mobilization'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/40 dark:bg-[#2B241E]/80 p-8 space-y-4"
              >
                <span className="text-xl font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums block">
                  {step.num}
                </span>
                <h3 className="text-xl font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                  {isAr ? step.titleAr : step.titleEn}
                </h3>
                <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                  {isAr ? step.descAr : step.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Six Quality Principles */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'مبادئ الجودة الستة' : 'Six Quality Principles'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'ضوابط التنفيذ والرقابة في كل مرحلة' : 'Operational Benchmarks Across Every Stage'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {QUALITY_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/75 p-7 space-y-3"
              >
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
            ))}
          </div>
        </div>
      </section>

      {/* 4. Site Supervision Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'الإشراف الميداني والسلامة' : 'Site Supervision & Safety'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
              {isAr ? 'إدارة منظمة للموقع وتطبيق إرشادات السلامة' : 'Structured Site Coordination and Safety Standards'}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'تحرص عقار لاند على تنظيم مواقع العمل، وتطبيق إرشادات السلامة العامة، والرقابة الفنية المستمرة في كافة مراحل التنفيذ لضمان التسليم المنظم وفق المخططات المعتمدة.'
                : 'Aqar Land maintains organized site supervision, clear safety practices, and continuous quality checks from initial mobilization through structured handover.'}
            </p>
            <div className="pt-2">
              <Link
                href={getLocalizedPath('/contact', lang)}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
              >
                <span>{isAr ? 'مناقشة متطلبات مشروعك' : 'Review Project Specifications'}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E] p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#2B241E]">
                <Image
                  src="/images/quality/site-supervision.jpg"
                  alt={
                    isAr
                      ? 'فريق الإشراف الميداني لعقار لاند يراجع جودة التنفيذ ومعايير السلامة في الموقع'
                      : 'Aqar Land site engineering supervision inspecting build quality and safety compliance'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#6B6057] dark:text-[#C2B5A6]">
                <span>{isAr ? 'معايير الإشراف الميداني' : 'Site Supervision Standards'}</span>
                <span>{isAr ? 'أبوظبي، الإمارات' : 'Abu Dhabi, UAE'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </div>
  );
}
