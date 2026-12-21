'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { getActiveContacts } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import { ArrowRight, ArrowLeft, Phone, MessageSquare } from 'lucide-react';

interface ClosingCtaBandProps {
  headingEn?: string;
  headingAr?: string;
  bodyEn?: string;
  bodyAr?: string;
}

export default function ClosingCtaBand({
  headingEn = "Let's plan your next project",
  headingAr = 'لنخطط لمشروعك القادم',
  bodyEn = 'Speak directly with our Abu Dhabi team regarding contracting, property management, or scheduled building maintenance.',
  bodyAr = 'تواصل مباشرة مع فريقنا في أبوظبي لمناقشة أعمال المقاولات أو إدارة العقارات أو الصيانة العامة.',
}: ClosingCtaBandProps) {
  const { lang, isAr } = useLanguage();
  const contacts = getActiveContacts();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="border-t border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD] dark:bg-[#2B241E] pattern-lattice">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'أبوظبي، الإمارات العربية المتحدة' : 'Abu Dhabi, United Arab Emirates'}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] text-balance">
              {isAr ? headingAr : headingEn}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr ? bodyAr : bodyEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={getLocalizedPath('/contact', lang)}
              className="min-h-[48px] inline-flex items-center gap-2.5 rounded-xl bg-[#C2491D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-2"
            >
              <span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
            </Link>

            <a
              href={contacts.landlineTel}
              className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-5 py-3.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
            >
              <Phone className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" strokeWidth={1.75} />
              <span dir="ltr" className="tabular-nums">
                {contacts.landline}
              </span>
            </a>

            <a
              href={contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] px-5 py-3.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
            >
              <MessageSquare className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" strokeWidth={1.75} />
              <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
