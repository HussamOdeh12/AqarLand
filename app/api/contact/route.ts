import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const SERVICE_TITLES: Record<string, { en: string; ar: string }> = {
  'general-contracting': { en: 'General Contracting', ar: 'المقاولات العامة' },
  'building-maintenance': { en: 'Building Maintenance', ar: 'صيانة المباني' },
  'support-services': { en: 'Support Services', ar: 'خدمات الدعم والمساندة' },
  'project-management': { en: 'Project Management', ar: 'إدارة المشاريع' },
  'design-structural': { en: 'Design & Structural Analysis', ar: 'التصميم والتحليل الإنشائي' },
  'design-structural-analysis': { en: 'Design & Structural Analysis', ar: 'التصميم والتحليل الإنشائي' },
  'project-execution': { en: 'Project Execution', ar: 'تنفيذ المشاريع' },
};

function sanitize(input: unknown): string {
  if (typeof input !== 'string') return '';
  return input.trim().replace(/[<>]/g, '');
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 120;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown-ip';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: 'RATE_LIMITED',
          message: 'Too many requests. Please wait a few minutes before submitting again.',
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'INVALID_PAYLOAD', message: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    if (body.botField || body.website) {
      return NextResponse.json({ success: true, message: 'Inquiry received successfully.' });
    }

    const name = sanitize(body.name);
    const company = sanitize(body.company);
    const email = sanitize(body.email).toLowerCase();
    const phone = sanitize(body.phone);
    const serviceKey = sanitize(body.service || body.discipline);
    const message = sanitize(body.message);
    const language = body.lang === 'ar' ? 'ar' : 'en';

    if (!name || name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_FAILED', message: 'Please provide a valid name (2-100 characters).' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_FAILED', message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 3000) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_FAILED', message: 'Please provide project details (5-3000 characters).' },
        { status: 400 }
      );
    }

    if (company && company.length > 100) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_FAILED', message: 'Company name is too long.' },
        { status: 400 }
      );
    }

    if (phone && phone.length > 50) {
      return NextResponse.json(
        { success: false, error: 'VALIDATION_FAILED', message: 'Phone number is too long.' },
        { status: 400 }
      );
    }

    const serviceInfo = SERVICE_TITLES[serviceKey] || {
      en: serviceKey || 'General Contracting',
      ar: serviceKey || 'المقاولات العامة',
    };
    const serviceTitle = language === 'ar' ? `${serviceInfo.ar} (${serviceInfo.en})` : serviceInfo.en;

    const recipientEmail = process.env.CONTACT_TO_EMAIL || 'info@aqarland.ae';
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
    const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || (smtpUser ? `"Aqar Land Website" <${smtpUser}>` : `"Aqar Land Inquiries" <${recipientEmail}>`);
    const timestamp = new Date().toISOString();

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          success: false,
          fallback: 'whatsapp',
          error: 'SMTP_UNCONFIGURED',
          message: 'Mail delivery service is not configured; using direct WhatsApp handoff.',
        },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `Aqar Land Website Inquiry — ${serviceInfo.en} — ${name}`;
    const textContent = `
Aqar Land Website Inquiry
========================================

Name: ${name}
Company: ${company || 'N/A'}
Email: ${email}
Phone: ${phone || 'N/A'}
Service / Discipline: ${serviceTitle}
Language: ${language === 'ar' ? 'Arabic' : 'English'}
Submission Time: ${timestamp}
Source: Aqar Land Website (https://aqarland.ae)

Project Specifications / Requirements:
----------------------------------------
${message}
========================================
`.trim();

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Aqar Land Website Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1F1A16; background-color: #FBF7F1; padding: 24px;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E3D7C7; padding: 32px;">
    <div style="border-bottom: 2px solid #C2491D; padding-bottom: 16px; margin-bottom: 24px;">
      <h2 style="margin: 0; color: #1F1A16; font-size: 20px;">Aqar Land — Website Inquiry</h2>
      <p style="margin: 4px 0 0 0; color: #8E3315; font-size: 12px; font-weight: bold;">Abu Dhabi, UAE</p>
    </div>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold; width: 140px;">Client Name:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD;">${name}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold;">Company:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD;">${company || 'N/A'}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold;">Email Address:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD;"><a href="mailto:${email}" style="color: #C2491D; text-decoration: none;">${email}</a></td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold;">Phone Number:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD;">${phone || 'N/A'}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold;">Discipline / Service:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; color: #C2491D; font-weight: bold;">${serviceTitle}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD; font-weight: bold;">Language:</td><td style="padding: 8px 0; border-bottom: 1px solid #F3EADD;">${language === 'ar' ? 'Arabic' : 'English'}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: bold;">Received At:</td><td style="padding: 8px 0; font-family: monospace; font-size: 12px;">${timestamp}</td></tr>
    </table>
    <div style="background-color: #FBF7F1; border: 1px solid #E3D7C7; padding: 20px; margin-bottom: 24px;">
      <h3 style="margin: 0 0 12px 0; font-size: 13px; color: #8E3315;">Project Specifications / Message</h3>
      <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${message}</p>
    </div>
    <div style="font-size: 11px; color: #6B6057; border-top: 1px solid #E3D7C7; padding-top: 16px;">
      <p style="margin: 0;">Sent from the Aqar Land website contact form (https://aqarland.ae).</p>
    </div>
  </div>
</body>
</html>
`.trim();

    await transporter.sendMail({
      from: smtpFrom,
      to: recipientEmail,
      replyTo: email,
      subject,
      text: textContent,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you. Your inquiry has been sent successfully.',
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('[Contact API] Failed to send email:', err?.message || err);
    return NextResponse.json(
      {
        success: false,
        error: 'DISPATCH_ERROR',
        message: "We couldn't send your inquiry. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }
}
