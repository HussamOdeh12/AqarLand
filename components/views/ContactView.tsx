'use client';

import React, { Suspense } from 'react';
import { useLanguage } from '@/lib/language-context';
import { BRAND, SHOW_TEAM_CONTACTS, TEAM_CONTACTS, getActiveContacts } from '@/src/config/brand';
import ContactForm from '@/components/ContactForm';
import { MapPin, Phone, Mail, ExternalLink, MessageSquare } from 'lucide-react';

export default function ContactView() {
  const { isAr } = useLanguage();
  const contacts = getActiveContacts();

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* Header */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E]/40 py-16 lg:py-24 pattern-lattice">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'أبوظبي، الإمارات العربية المتحدة' : 'Abu Dhabi, United Arab Emirates'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-tight text-balance">
              {isAr ? 'تواصل مع فريقنا في أبوظبي' : 'Contact Aqar Land'}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'تواصل معنا لطلبات المقاولات العامة، إدارة العقارات، الصيانة العامة، أو استشارات المشاريع في أبوظبي والإمارات.'
                : 'Reach out to discuss contracting works, property management, general maintenance, or project execution requirements.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/45 dark:bg-[#2B241E]/80 p-7 sm:p-8 space-y-6">
                <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                  {isAr ? 'قنوات التواصل المباشرة' : 'Direct Contact Details'}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    <MapPin className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
                    <span>{isAr ? 'المقر الرئيسي بأبوظبي' : 'Abu Dhabi Headquarters'}</span>
                  </div>
                  <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] ps-6">
                    {isAr ? contacts.addressAr : contacts.addressEn}
                  </p>
                  <div className="ps-6 pt-1">
                    <a
                      href={BRAND.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline"
                    >
                      <span>{isAr ? 'فتح الموقع في خرائط جوجل' : 'Open in Google Maps'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    <Phone className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
                    <span>{isAr ? 'الهاتف الثابت' : 'Landline'}</span>
                  </div>
                  <p className="text-sm ps-6" dir="ltr">
                    <a
                      href={contacts.landlineTel}
                      className="font-medium tabular-nums text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
                    >
                      {contacts.landline}
                    </a>
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    <MessageSquare className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
                    <span>{isAr ? 'الهاتف المتحرك وواتساب' : 'Mobile & WhatsApp'}</span>
                  </div>
                  <p className="text-sm ps-6" dir="ltr">
                    <a
                      href={contacts.mobileTel}
                      className="font-medium tabular-nums text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
                    >
                      {contacts.mobile}
                    </a>
                  </p>
                  <div className="ps-6">
                    <a
                      href={contacts.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline"
                    >
                      <span>{isAr ? 'مراسلة عبر واتساب' : 'Message on WhatsApp'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                    <Mail className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
                    <span>{isAr ? 'البريد الإلكتروني' : 'Email'}</span>
                  </div>
                  <p className="text-sm ps-6">
                    <a
                      href={contacts.emailMailto}
                      className="font-medium text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
                    >
                      {contacts.email}
                    </a>
                  </p>
                </div>
              </div>

              {SHOW_TEAM_CONTACTS && (
                <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/35 dark:bg-[#2B241E]/60 p-6 space-y-4">
                  <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
                    {isAr ? 'إدارة الفريق' : 'Leadership Contacts'}
                  </p>
                  <ul className="space-y-3">
                    {TEAM_CONTACTS.map((member) => (
                      <li key={member.id} className="text-sm flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                            {isAr ? member.nameAr : member.nameEn}
                          </p>
                          <p className="text-xs text-[#6B6057] dark:text-[#C2B5A6]">
                            {isAr ? member.roleAr : member.roleEn}
                          </p>
                        </div>
                        <a
                          href={member.phoneTel}
                          dir="ltr"
                          className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C] hover:underline"
                        >
                          {member.phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={null}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
