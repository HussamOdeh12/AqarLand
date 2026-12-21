'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import { getActiveContacts } from '@/src/config/brand';
import { DISCIPLINES } from '@/src/data/content';
import { PROJECTS } from '@/src/data/projects';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Mail,
  Phone,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface FieldErrors {
  name?: string;
  email?: string;
  discipline?: string;
  message?: string;
}

export default function ContactForm() {
  const { lang, isAr } = useLanguage();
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
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success-smtp' | 'success-whatsapp' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const [handoffUrls, setHandoffUrls] = useState<{ whatsapp: string; mailto: string } | null>(null);

  const selectedDiscipline =
    DISCIPLINES.find((d) => d.slug === formData.discipline) || DISCIPLINES[0];

  const buildHandoffUrls = () => {
    const disciplineLabel = isAr ? selectedDiscipline.titleAr : selectedDiscipline.titleEn;
    const summaryText = isAr
      ? [
          `مرحباً عقار لاند،`,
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
          `Hello Aqar Land,`,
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
      next.name = isAr
        ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
        : 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = isAr
        ? 'يرجى إدخال عنوان بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
    }
    if (!formData.discipline) {
      next.discipline = isAr ? 'يرجى اختيار مجال الخدمة.' : 'Please select a service discipline.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      next.message = isAr
        ? 'يرجى كتابة تفاصيل المشروع (5 أحرف على الأقل).'
        : 'Please provide project details (at least 5 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFormError(
        isAr
          ? 'يرجى تصحيح الحقول المحددة أدناه قبل الإرسال.'
          : 'Please review and correct the highlighted fields below.'
      );
      return;
    }

    // Honeypot anti-spam trap: silently confirm without dispatching
    if (formData.botField.trim().length > 0) {
      setStatus('success-smtp');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          service: formData.discipline,
          message: formData.message.trim(),
          botField: formData.botField,
          lang,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus('success-smtp');
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          discipline: 'general-contracting',
          message: '',
          botField: '',
        });
        return;
      }

      // If SMTP is not configured or unavailable, hand off via prefilled WhatsApp with mailto fallback
      if (
        response.status === 503 ||
        data?.error === 'SMTP_UNCONFIGURED' ||
        data?.fallback === 'whatsapp'
      ) {
        const urls = buildHandoffUrls();
        setHandoffUrls(urls);
        setStatus('success-whatsapp');
        if (typeof window !== 'undefined') {
          try {
            window.open(urls.whatsapp, '_blank', 'noopener,noreferrer');
          } catch {
            // Popup blocked; direct action links remain visible in confirmation view
          }
        }
        return;
      }

      setStatus('error');
      setFormError(
        data?.message ||
          (isAr
            ? 'تعذر إرسال الطلب حالياً. يمكنك استخدام واتساب أو البريد الإلكتروني أدناه.'
            : 'Unable to submit right now. Please use WhatsApp or email below.')
      );
    } catch {
      const urls = buildHandoffUrls();
      setHandoffUrls(urls);
      setStatus('success-whatsapp');
      if (typeof window !== 'undefined') {
        try {
          window.open(urls.whatsapp, '_blank', 'noopener,noreferrer');
        } catch {
          // Ignore popup blockers
        }
      }
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrors({});
    setFormError('');
    setHandoffUrls(null);
  };

  const inputBaseClass =
    'w-full rounded-xl border bg-[#FBF7F1] dark:bg-[#1F1A16] px-4 py-3 text-sm text-[#1F1A16] dark:text-[#F3EADD] placeholder:text-[#6B6057]/75 dark:placeholder:text-[#C2B5A6]/60 focus:outline-2 focus:outline-[#1793D4] focus:outline-offset-0 transition-colors disabled:opacity-60';

  if (status === 'success-smtp' || status === 'success-whatsapp') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#C2491D] dark:border-[#E8845C] bg-[#F3EADD]/60 dark:bg-[#2B241E] p-8 sm:p-10 space-y-6"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C2491D] text-white">
          <Check className="h-6 w-6" strokeWidth={2} />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
            {status === 'success-whatsapp'
              ? isAr
                ? 'تم تجهيز رسالتك عبر واتساب'
                : 'Your inquiry is ready on WhatsApp'
              : isAr
              ? 'تم إرسال استفسارك بنجاح'
              : 'Inquiry Sent Successfully'}
          </h3>
          <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed max-w-xl">
            {status === 'success-whatsapp'
              ? isAr
                ? 'تم فتح نافذة واتساب محملة بتفاصيل مشروعك. إذا لم تُفتح تلقائياً، يمكنك المتابعة عبر الأزرار أدناه أو الإرسال عبر البريد الإلكتروني.'
                : 'A prefilled WhatsApp message with your project details has been prepared. If it did not open automatically, continue below or send via email.'
              : isAr
              ? 'شكراً لتواصلك مع عقار لاند. سيتواصل معك فريقنا في أبوظبي قريباً.'
              : 'Thank you for contacting Aqar Land. Our Abu Dhabi team will review your inquiry and respond shortly.'}
          </p>
        </div>

        {status === 'success-whatsapp' && handoffUrls && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={handoffUrls.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{isAr ? 'فتح رسالة واتساب' : 'Open WhatsApp Message'}</span>
            </a>

            <a
              href={handoffUrls.mailto}
              className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] px-6 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
            >
              <Mail className="h-4 w-4 text-[#8E3315] dark:text-[#E8845C]" />
              <span>{isAr ? 'إرسال عبر البريد الإلكتروني' : 'Send via Email (mailto)'}</span>
            </a>
          </div>
        )}

        <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B]">
          <button
            type="button"
            onClick={resetForm}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] px-5 py-2.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
          >
            <span>{isAr ? 'إرسال استفسار آخر' : 'Submit Another Inquiry'}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/45 dark:bg-[#2B241E]/75 p-7 sm:p-10">
      <div className="mb-8 border-b border-[#E3D7C7] dark:border-[#3D332B] pb-5 space-y-2">
        <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
          {isAr ? 'نموذج الاستفسار الهندسي' : 'Project Inquiry Form'}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
          {isAr ? 'أرسل تفاصيل مشروعك' : 'Send Your Project Details'}
        </h2>
        <p className="text-sm text-[#6B6057] dark:text-[#C2B5A6]">
          {isAr
            ? 'أدخل بيانات التواصل ونطاق العمل للتنسيق المباشر مع فريقنا في أبوظبي.'
            : 'Provide your contact details and scope to coordinate directly with our Abu Dhabi team.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-botField">Leave this field blank</label>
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
            className="rounded-xl border border-[#8E3315]/40 dark:border-[#E8845C]/40 bg-[#C2491D]/10 p-4 text-sm text-[#8E3315] dark:text-[#E8845C] space-y-3"
          >
            <div className="flex items-start gap-2.5 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0 mt-1" />
              <span>{formError}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#C2491D]/20 text-xs text-[#1F1A16] dark:text-[#F3EADD]">
              <a href={contacts.emailMailto} className="inline-flex items-center gap-1.5 underline">
                <Mail className="h-3.5 w-3.5" />
                <span>{contacts.email}</span>
              </a>
              <a href={contacts.landlineTel} className="inline-flex items-center gap-1.5 underline" dir="ltr">
                <Phone className="h-3.5 w-3.5" />
                <span className="tabular-nums">{contacts.landline}</span>
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
            >
              {isAr ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              disabled={status === 'submitting'}
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={`${inputBaseClass} ${
                errors.name ? 'border-[#C2491D] dark:border-[#E8845C]' : 'border-[#DFD1C0] dark:border-[#3D332B]'
              }`}
              placeholder={isAr ? 'مثال: طارق النعيمي' : 'e.g. Tariq Al-Nuaimi'}
            />
            {errors.name && (
              <p id="contact-name-error" className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-company"
              className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
            >
              {isAr ? 'الشركة / الجهة' : 'Company'}
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              disabled={status === 'submitting'}
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className={`${inputBaseClass} border-[#DFD1C0] dark:border-[#3D332B]`}
              placeholder={isAr ? 'اختياري' : 'Optional'}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
            >
              {isAr ? 'البريد الإلكتروني *' : 'Email *'}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              disabled={status === 'submitting'}
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={`${inputBaseClass} ${
                errors.email ? 'border-[#C2491D] dark:border-[#E8845C]' : 'border-[#DFD1C0] dark:border-[#3D332B]'
              }`}
              placeholder="name@domain.ae"
              dir="ltr"
            />
            {errors.email && (
              <p id="contact-email-error" className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
            >
              {isAr ? 'رقم الهاتف' : 'Phone'}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              disabled={status === 'submitting'}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`${inputBaseClass} border-[#DFD1C0] dark:border-[#3D332B] tabular-nums`}
              placeholder="+971 50 000 0000"
              dir="ltr"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-discipline"
            className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
          >
            {isAr ? 'مجال الخدمة *' : 'Service Discipline *'}
          </label>
          <select
            id="contact-discipline"
            name="discipline"
            required
            aria-required="true"
            disabled={status === 'submitting'}
            value={formData.discipline}
            onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
            className={`${inputBaseClass} border-[#DFD1C0] dark:border-[#3D332B]`}
          >
            {DISCIPLINES.map((d) => (
              <option key={d.id} value={d.slug}>
                {d.number} — {isAr ? d.titleAr : d.titleEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
          >
            {isAr ? 'تفاصيل المشروع *' : 'Project Details *'}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            disabled={status === 'submitting'}
            value={formData.message}
            onChange={(e) => {
              setFormData({ ...formData, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            className={`${inputBaseClass} resize-y ${
              errors.message ? 'border-[#C2491D] dark:border-[#E8845C]' : 'border-[#DFD1C0] dark:border-[#3D332B]'
            }`}
            placeholder={
              isAr
                ? 'اذكر موقع المشروع ونطاق العمل المطلوب أو احتياجات الصيانة...'
                : 'Outline project location, required scope, or maintenance requirements...'
            }
          />
          {errors.message && (
            <p id="contact-message-error" className="flex items-center gap-1.5 text-xs font-medium text-[#8E3315] dark:text-[#E8845C]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#C2491D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-2"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{isAr ? 'جاري الإرسال...' : 'Submitting...'}</span>
              </>
            ) : (
              <>
                <span>{isAr ? 'إرسال الاستفسار' : 'Submit Inquiry'}</span>
                <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B6057] dark:text-[#C2B5A6]">
            <span>{isAr ? 'أو تواصل مباشرة:' : 'Or direct:'}</span>
            <a
              href={contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#8E3315] dark:text-[#E8845C]" />
              <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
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
