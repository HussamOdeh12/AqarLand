'use client';

import React, { Suspense, useRef } from 'react';
import { MapPin, Phone, Mail, MessageSquare, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import {
  BRAND,
  SHOW_TEAM_CONTACTS,
  TEAM_CONTACTS,
  getActiveContacts,
} from '@/src/config/brand';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import ContactForm from '@/components/ContactForm';

export default function ContactView() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const contacts = getActiveContacts();

  useLineReveal(scopeRef);
  useHairlineDraw(scopeRef, '[data-hairline]', isAr);

  return (
    <div
      ref={scopeRef}
      className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]"
    >
      <section className="pt-32 sm:pt-36 pb-24 lg:pb-32 page-gutter">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Start Column: Large Statement + Direct Channels */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <div data-line-reveal>
                <Eyebrow>{copy.contact.eyebrow}</Eyebrow>
              </div>
              <h1
                data-line-reveal
                className="heading-section text-[clamp(36px,4.5vw,60px)] text-[#1F1A16] dark:text-[#F3EADD]"
              >
                {copy.contact.heading}
              </h1>
              <p
                data-line-reveal
                className="text-base sm:text-lg text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed"
              >
                {copy.contact.subtitle}
              </p>
            </div>

            <div className="space-y-6">
              <p className="eyebrow-label text-[#8E3315] dark:text-[#E8845C]">
                {copy.contact.directLabel}
              </p>
              <Hairline />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-[#8E3315] dark:text-[#E8845C] mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                      {copy.contact.hqTitle}
                    </p>
                    <p className="text-base font-medium">
                      {isAr ? contacts.addressAr : contacts.addressEn}
                    </p>
                    <a
                      href={BRAND.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8E3315] dark:text-[#E8845C] hover:underline"
                    >
                      <span>{copy.contact.mapsLink}</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="h-5 w-5 shrink-0 text-[#8E3315] dark:text-[#E8845C] mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                      {copy.contact.landlineTitle}
                    </p>
                    <a
                      href={contacts.landlineTel}
                      dir="ltr"
                      className="inline-block text-base font-medium tabular-nums hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                    >
                      {contacts.landline}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageSquare
                    className="h-5 w-5 shrink-0 text-[#8E3315] dark:text-[#E8845C] mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                      {copy.contact.mobileTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={contacts.mobileTel}
                        dir="ltr"
                        className="text-base font-medium tabular-nums hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                      >
                        {contacts.mobile}
                      </a>
                      <a
                        href={contacts.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#8E3315] dark:text-[#E8845C] hover:underline"
                      >
                        {copy.contact.whatsappLink}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#8E3315] dark:text-[#E8845C] mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                      {copy.contact.emailTitle}
                    </p>
                    <a
                      href={contacts.emailMailto}
                      dir="ltr"
                      className="inline-block text-base font-medium hover:text-[#8E3315] dark:hover:text-[#E8845C] transition-colors"
                    >
                      {contacts.email}
                    </a>
                  </div>
                </div>
              </div>

              {SHOW_TEAM_CONTACTS && (
                <div className="pt-6 space-y-4">
                  <Hairline />
                  <p className="eyebrow-label text-[#8E3315] dark:text-[#E8845C]">
                    {copy.contact.teamLabel}
                  </p>
                  <div className="space-y-3">
                    {TEAM_CONTACTS.map((member) => (
                      <div key={member.id} className="flex items-center justify-between gap-4 text-sm">
                        <div>
                          <p className="font-medium">
                            {isAr ? member.nameAr : member.nameEn}
                          </p>
                          <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                            {isAr ? member.roleAr : member.roleEn}
                          </p>
                        </div>
                        <a
                          href={member.phoneTel}
                          dir="ltr"
                          className="tabular-nums text-[#8E3315] dark:text-[#E8845C] hover:underline"
                        >
                          {member.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* End Column: Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD]/50 dark:bg-[#2B241E] p-10 min-h-[420px]" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
