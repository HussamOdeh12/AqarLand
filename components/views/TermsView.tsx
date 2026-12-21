'use client';

import React from 'react';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';

export default function TermsView() {
  const { isAr } = useLanguage();
  const contacts = getActiveContacts();

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-3">
          <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
            {isAr ? 'الشروط والأحكام • دولة الإمارات' : 'Terms & Conditions · UAE'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
            {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
          </h1>
          <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6]">
            {isAr
              ? 'الشروط والأحكام الحاكمة لاستخدام الموقع الإلكتروني والتواصل مع مؤسسة عقارلاند للمقاولات العامة والنقل.'
              : 'Terms governing website usage and formal contracting inquiries with Aqarland Contracting & Transporting Est.'}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-6">
          {isAr && (
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] p-5 text-sm text-[#1F1A16] dark:text-[#F3EADD]">
              ملاحظة: النص القانوني المعتمد للشروط والأحكام منشور أدناه باللغة الإنجليزية كما هو معتمد في وثائق المؤسسة.
            </div>
          )}

          <div
            dir="ltr"
            lang="en"
            className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/75 p-8 sm:p-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#6B6057] dark:text-[#C2B5A6]"
          >
            <div>
              <h2 className="text-xl font-bold text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                1. Acceptance &amp; Engagement
              </h2>
              <p>
                Access to this website is governed by these terms. Submitting specifications or requests for quotation does not constitute a binding contract until formal, mutual contracting agreements are executed.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                2. Engineering Consultations &amp; Proposals
              </h2>
              <p>
                All preliminary proposals, scope assessments, and timelines are developed following architectural reviews and local municipal parameters in the United Arab Emirates.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E3D7C7] dark:border-[#3D332B] flex flex-wrap items-center gap-6 text-xs">
              <span className="font-semibold text-[#8E3315] dark:text-[#E8845C]">{BRAND.legalEn}</span>
              <span>Abu Dhabi, UAE</span>
              <span className="tabular-nums">{contacts.landline}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
