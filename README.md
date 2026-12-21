# Aqar Land (`عقار لاند`)

Official bilingual corporate website for **Aqar Land** (**Aqarland Contracting & Transporting Est.** / مؤسسة عقارلاند للمقاولات العامة والنقل), an Emirati-owned contracting, property management, project management, and general maintenance enterprise in Abu Dhabi, UAE.

---

## Launch Verification Notes

- **Two phone sets exist in company materials. Confirm which is correct before launch.**
  - Active website primary numbers (`USE_PROFILE_CONTACTS = false` in `src/config/brand.ts`):
    - Landline: `+971 2 658 8909`
    - Mobile / WhatsApp: `+971 50 475 4070`
    - Email: `info@aqarland.ae`
  - Alternate numbers from the 2025 company profile PDF (`ALTERNATE_PROFILE_CONTACTS` in `src/config/brand.ts`):
    - Landline: `+971 2 884 8213`
    - Mobile: `+971 50 998 1089`
    - P.O. Box: `P.O. Box 77171, Abu Dhabi`
- **Arabic copy needs native review before launch.**

---

## Brand & Data Configuration Flags (`src/config/brand.ts`)

All contact and photo verification flags are centralized in `src/config/brand.ts`:

1. **Switching to Company Profile PDF Contact Details (`USE_PROFILE_CONTACTS`)**:
   - Currently `export const USE_PROFILE_CONTACTS = false;` (renders `+971 2 658 8909` and `+971 50 475 4070`).
   - To switch site-wide to the alternate company profile numbers (`+971 2 884 8213`, `+971 50 998 1089`), change `USE_PROFILE_CONTACTS` to `true` in `src/config/brand.ts` and rebuild.

2. **Showing Individual Team Contacts (`SHOW_TEAM_CONTACTS`)**:
   - Currently `export const SHOW_TEAM_CONTACTS = false;` (team phone numbers are stored in `TEAM_CONTACTS` and not rendered).
   - To expose individual team contacts if approved for public display, change `SHOW_TEAM_CONTACTS` to `true` in `src/config/brand.ts`.

3. **Confirming Project Photography (`PROJECT_PHOTOS_ARE_ACTUAL`)**:
   - Currently `export const PROJECT_PHOTOS_ARE_ACTUAL = false;`. While `false`, every project photo displays an `"Illustrative image"` / `"صورة توضيحية"` caption because the image is not confirmed to show that specific project.
   - **Owner action**: Set `export const PROJECT_PHOTOS_ARE_ACTUAL = true;` in `src/config/brand.ts` **only** if you have confirmed that the photos in `public/images/projects/` are actual photographs of those specific listed projects.

---

## Routes & Localization

- **English** (default, `lang="en" dir="ltr"`): `/`, `/services`, `/projects`, `/about`, `/quality`, `/quality-approach`, `/contact`, `/privacy-policy`, `/terms-conditions`
- **Arabic** (`lang="ar" dir="rtl"`): `/ar`, `/ar/services`, `/ar/projects`, `/ar/about`, `/ar/quality`, `/ar/quality-approach`, `/ar/contact`, `/ar/privacy-policy`, `/ar/terms-conditions`
- Legacy service anchors `/services#01-general-contracting` through `#06-project-execution` are preserved inside the service pillars.

---

## Contact Form Behavior

The `/contact` form preserves all fields and the `botField` honeypot. It posts to `/api/contact`:
- If `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are configured in `.env`, the inquiry is sent via Nodemailer SMTP.
- If SMTP is not configured (`SMTP_UNCONFIGURED`), a validated submission opens a prefilled WhatsApp message (`https://wa.me/971504754070`) and provides a `mailto:info@aqarland.ae` fallback.

---

## Local Development & Production Build

```bash
npm install
npm run dev
```

Run tests, lint, typecheck, and build:

```bash
npx --yes tsx --test src/data/projects.test.ts
npm run lint
npx tsc --noEmit
npm run build
```
