'use client';

import React from 'react';
import { useLanguage } from '@/lib/language-context';
import { BRAND, getActiveContacts } from '@/src/config/brand';
import { getCopy } from '@/src/data/i18n';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';

export default function PrivacyView() {
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const contacts = getActiveContacts();

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <section className="pt-32 sm:pt-36 pb-14 lg:pb-16 page-gutter border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
        <div className="mx-auto max-w-4xl space-y-4">
          <Eyebrow>{copy.legal.privacyEyebrow}</Eyebrow>
          <h1 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
            {copy.legal.privacyHeading}
          </h1>
          <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
            {copy.legal.privacySub}
          </p>
        </div>
      </section>

      <section className="page-gutter py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8">
          {isAr && copy.legal.arabicNotice && (
            <div className="rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD] dark:bg-[#2B241E] p-5 text-sm text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.legal.arabicNotice}
            </div>
          )}

          <div
            dir="ltr"
            lang="en"
            className="space-y-10 text-sm sm:text-base leading-relaxed text-[#6B6057] dark:text-[#B8AEA3]"
          >
            <div>
              <h2 className="text-xl font-medium text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                1. Introduction &amp; Scope
              </h2>
              <p>
                Aqarland Contracting &amp; Transporting Est. (Aqar Land) is committed to protecting the confidentiality and security of project inquiries and client information. This notice outlines how information is handled in accordance with the regulatory standards of the Emirate of Abu Dhabi and the United Arab Emirates.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                2. Information Handled
              </h2>
              <p>
                We collect data necessary to provide engineering consultations, contracting proposals, and project management services, including full names, corporate contact details, and project specifications.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-[#1F1A16] dark:text-[#F3EADD] mb-2">
                3. Blueprint &amp; Data Confidentiality
              </h2>
              <p>
                All engineering blueprints, bill of quantities, and architectural specifications are treated with strict confidentiality and used exclusively for feasibility assessment, project execution, or client-authorized coordination.
              </p>
            </div>

            <Hairline />

            <div className="flex flex-wrap items-center gap-6 text-xs">
              <span className="font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {BRAND.legalEn}
              </span>
              <span>Abu Dhabi, United Arab Emirates</span>
              <a
                href={contacts.emailMailto}
                className="text-[#8E3315] dark:text-[#E8845C] hover:underline"
              >
                {contacts.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
