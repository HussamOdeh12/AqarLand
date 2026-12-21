'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import { getActiveContacts } from '@/src/config/brand';
import { DISCIPLINES } from '@/src/data/content';
import { PROJECTS } from '@/src/data/projects';
import { getCopy } from '@/src/data/i18n';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Mail,
  Phone,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { Eyebrow } from '@/src/components/ui/Eyebrow';

interface FieldErrors {
  name?: string;
  email?: string;
  discipline?: string;
  message?: string;
}

export default function ContactForm() {
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const searchParams = useSearchParams();
  const contacts = getActiveContacts();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const initialService = useMemo(() => {
    const param = searchParams?.get('service');
    if (param && DISCIPLINES.some((d) => d.slug === param)) {
      return param;
    }
    return 'general-contracting';
  }, [searchParams]);

  const initialProjectNote = useMemo(() => {
    const projId = searchParams?.get('project');
    if (!projId) return '';
    const found = PROJECTS.find((p) => p.id === projId);
    if (!found) return '';
    return isAr
      ? `طلب استشارة بخصوص مشروع مماثل: ${found.titleAr}`
      : `Consultation request regarding similar project: ${found.titleEn}`;
  }, [searchParams, isAr]);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    discipline: initialService,
    message: initialProjectNote,
    botField: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const [handoffUrls, setHandoffUrls] = useState<{ whatsapp: string; mailto: string } | null>(null);

  const selectedDiscipline =
    DISCIPLINES.find((d) => d.slug === formData.discipline) ?? DISCIPLINES[0];

  const buildHandoffUrls = () => {
    const disciplineLabel = isAr ? selectedDiscipline.titleAr : selectedDiscipline.titleEn;
    const summaryText = isAr
      ? [
          'مرحباً عقار لاند،',
          `الاسم: ${formData.name.trim()}`,
          formData.company.trim() ? `المؤسسة/الشركة: ${formData.company.trim()}` : '',
          `البريد الإلكتروني: ${formData.email.trim()}`,
          formData.phone.trim() ? `رقم الهاتف: ${formData.phone.trim()}` : '',
          `مجال الخدمة: ${disciplineLabel}`,
          `تفاصيل المشروع:\n${formData.message.trim()}`,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          'Hello Aqar Land,',
          `Name: ${formData.name.trim()}`,
          formData.company.trim() ? `Company: ${formData.company.trim()}` : '',
          `Email: ${formData.email.trim()}`,
          formData.phone.trim() ? `Phone: ${formData.phone.trim()}` : '',
          `Service Discipline: ${disciplineLabel}`,
          `Project Details:\n${formData.message.trim()}`,
        ]
          .filter(Boolean)
          .join('\n');

    const whatsapp = `https://wa.me/${contacts.whatsappDigits}?text=${encodeURIComponent(summaryText)}`;
    const subject = `Aqar Land Inquiry — ${selectedDiscipline.titleEn} — ${formData.name.trim()}`;
    const mailto = `${contacts.emailMailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;
    return { whatsapp, mailto };
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = copy.contact.valName;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = copy.contact.valEmail;
    }
    if (!formData.discipline) {
      next.discipline = copy.contact.valDiscipline;
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      next.message = copy.contact.valMessage;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFormError(copy.contact.valSummary);
      return;
    }

    // Honeypot anti-spam trap: silently confirm without generating links
    if (formData.botField.trim().length > 0) {
      setHandoffUrls(null);
      setStatus('ready');
      return;
    }

    const urls = buildHandoffUrls();
    setHandoffUrls(urls);
    setStatus('ready');
  };

  const resetForm = () => {
    setStatus('idle');
    setErrors({});
    setFormError('');
    setHandoffUrls(null);
  };

  const inputBaseClass =
    'w-full rounded-[12px] border bg-[#FBF7F1] dark:bg-[#1F1A16] px-4 py-3 text-sm text-[#1F1A16] dark:text-[#F3EADD] placeholder:text-[#6B6057]/75 dark:placeholder:text-[#B8AEA3]/60 transition-colors';

  if (status === 'ready') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#C2491D] dark:border-[#E8845C] bg-[#F3EADD] dark:bg-[#2B241E] p-8 sm:p-10 space-y-6"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#C2491D] text-white">
          <Check className="h-6 w-6" strokeWidth={2} />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-medium text-[#1F1A16] dark:text-[#F3EADD]">
            {copy.contact.doneTitle}
          </h3>
          <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed max-w-xl">
            {copy.contact.doneBody}
          </p>
        </div>

        {handoffUrls && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={handoffUrls.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center gap-2 rounded-[12px] bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
              <span>{copy.contact.openWa}</span>
            </a>

            <a
              href={handoffUrls.mailto}
              className="min-h-[48px] inline-flex items-center gap-2 rounded-[12px] border border-[#1F1A16]/20 dark:border-[#F3EADD]/20 bg-[#FBF7F1] dark:bg-[#1F1A16] px-6 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" strokeWidth={1.75} />
              <span>{copy.contact.openMail}</span>
            </a>
          </div>
        )}

        <div className="pt-4 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
          <button
            type="button"
            onClick={resetForm}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 px-5 py-2.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors cursor-pointer"
          >
            <span>{copy.contact.submitAnother}</span>
            <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD]/70 dark:bg-[#2B241E] p-7 sm:p-10">
      <div className="mb-8 border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pb-5 space-y-2.5">
        <Eyebrow>{copy.contact.formEyebrow}</Eyebrow>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
          {copy.contact.formHeading}
        </h2>
        <p className="text-sm text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
          {copy.contact.formSub}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-botField">{copy.contact.honeypotLabel}</label>
          <input
            id="contact-botField"
            name="botField"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.botField}
            onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
          />
        </div>

        {status === 'error' && formError && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-[12px] border border-[#8E3315]/40 dark:border-[#E8845C]/40 bg-[#C2491D]/10 p-4 text-sm text-[#8E3315] dark:text-[#E8845C] space-y-3"
          >
            <div className="flex items-start gap-2.5 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" strokeWidth={1.75} />
              <span>{formError}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#C2491D]/20 text-xs text-[#1F1A16] dark:text-[#F3EADD]">
              <a href={contacts.emailMailto} className="inline-flex items-center gap-1.5 underline">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{contacts.email}</span>
              </a>
              <a href={contacts.landlineTel} className="inline-flex items-center gap-1.5 underline" dir="ltr">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span className="tabular-nums">{contacts.landline}</span>
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block text-sm font-medium">
              {copy.contact.nameLabel}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={`${inputBaseClass} ${
                errors.name
                  ? 'border-[#C2491D] dark:border-[#E8845C]'
                  : 'border-[#1F1A16]/18 dark:border-[#F3EADD]/18'
              }`}
              placeholder={copy.contact.namePlaceholder}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-company" className="block text-sm font-medium">
              {copy.contact.companyLabel}
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className={`${inputBaseClass} border-[#1F1A16]/18 dark:border-[#F3EADD]/18`}
              placeholder={copy.contact.companyPlaceholder}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label htmlFor="contact-email" className="block text-sm font-medium">
              {copy.contact.emailLabel}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={`${inputBaseClass} ${
                errors.email
                  ? 'border-[#C2491D] dark:border-[#E8845C]'
                  : 'border-[#1F1A16]/18 dark:border-[#F3EADD]/18'
              }`}
              placeholder="name@domain.ae"
              dir="ltr"
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-phone" className="block text-sm font-medium">
              {copy.contact.phoneLabel}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`${inputBaseClass} border-[#1F1A16]/18 dark:border-[#F3EADD]/18 tabular-nums`}
              placeholder="+971 50 000 0000"
              dir="ltr"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-discipline" className="block text-sm font-medium">
            {copy.contact.disciplineLabel}
          </label>
          <select
            id="contact-discipline"
            name="discipline"
            required
            aria-required="true"
            value={formData.discipline}
            onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
            className={`${inputBaseClass} border-[#1F1A16]/18 dark:border-[#F3EADD]/18`}
          >
            {DISCIPLINES.map((d) => (
              <option key={d.id} value={d.slug}>
                {d.number} — {isAr ? d.titleAr : d.titleEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="block text-sm font-medium">
            {copy.contact.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            value={formData.message}
            onChange={(e) => {
              setFormData({ ...formData, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            className={`${inputBaseClass} resize-y ${
              errors.message
                ? 'border-[#C2491D] dark:border-[#E8845C]'
                : 'border-[#1F1A16]/18 dark:border-[#F3EADD]/18'
            }`}
            placeholder={copy.contact.messagePlaceholder}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#C2491D] px-7 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors cursor-pointer"
          >
            <span>{copy.contact.submitBtn}</span>
            <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B6057] dark:text-[#B8AEA3]">
            <span>{copy.contact.orDirect}</span>
            <a
              href={contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#8E3315] dark:text-[#E8845C]" />
              <span>{copy.closing.whatsapp}</span>
            </a>
            <a
              href={contacts.landlineTel}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
            >
              <Phone className="h-3.5 w-3.5 text-[#8E3315] dark:text-[#E8845C]" />
              <span dir="ltr" className="tabular-nums">
                {contacts.landline}
              </span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
