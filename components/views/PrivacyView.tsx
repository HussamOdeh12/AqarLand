'use client';

import React from 'react';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';

export default function PrivacyView() {
  const { isAr } = useLanguage();
  const contacts = getActiveContacts();

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-3">
          <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
            {isAr ? 'السياسات والشفافية • دولة الإمارات' : 'Legal & Governance · UAE'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6]">
            {isAr
              ? 'التزام مؤسسة عقارلاند للمقاولات العامة والنقل بحماية خصوصيتك ومعلوماتك وفق القوانين المعمول بها في دولة الإمارات.'
              : 'Our commitment to data protection and client privacy under UAE commercial regulations.'}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-6">
          {isAr && (
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] p-5 text-sm text-[#1F1A16] dark:text-[#F3EADD]">
              ملاحظة: النص القانوني المعتمد لسياسة الخصوصية منشور أدناه باللغة الإنجليزية كما هو معتمد في وثائق المؤسسة.
            </div>
          )}

          <div
            dir="ltr"
            lang="en"
            className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/75 p-8 sm:p-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#6B6057] dark:text-[#C2B5A6]"
          >
            <div>
              <h2 className="text-xl font-bold text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                1. Introduction &amp; Scope
              </h2>
              <p>
                Aqarland Contracting &amp; Transporting Est. (Aqar Land) is committed to protecting the confidentiality and security of project inquiries and client information. This notice outlines how information is handled in accordance with the regulatory standards of the Emirate of Abu Dhabi and the United Arab Emirates.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                2. Information Handled
              </h2>
              <p>
                We collect data necessary to provide engineering consultations, contracting proposals, and project management services, including full names, corporate contact details, and project specifications.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                3. Blueprint &amp; Data Confidentiality
              </h2>
              <p>
                All engineering blueprints, bill of quantities, and architectural specifications are treated with strict confidentiality and used exclusively for feasibility assessment, project execution, or client-authorized coordination.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E3D7C7] dark:border-[#3D332B] flex flex-wrap items-center gap-6 text-xs">
              <span className="font-semibold text-[#8E3315] dark:text-[#E8845C]">{BRAND.legalEn}</span>
              <span>Abu Dhabi, United Arab Emirates</span>
              <a href={contacts.emailMailto} className="text-[#8E3315] dark:text-[#E8845C] hover:underline">
                {contacts.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
