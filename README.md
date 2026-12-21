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
- **Arabic copy needs native review before launch.** All Modern Standard Arabic UI and content strings live in `src/data/content.ts` and `src/data/i18n.ts`.

---

## Brand & Data Configuration Flags (`src/config/brand.ts`)

1. **`USE_PROFILE_CONTACTS`** (default `false`):
   - Renders `+971 2 658 8909` and `+971 50 475 4070`. Set to `true` to switch site-wide to `ALTERNATE_PROFILE_CONTACTS`.
2. **`SHOW_TEAM_CONTACTS`** (default `false`):
   - Individual leadership phone numbers are stored in `TEAM_CONTACTS` and hidden unless set to `true`.
3. **`PROJECT_PHOTOS_ARE_ACTUAL`** (default `false`):
   - While `false`, project listings display an `"Illustrative image"` / `"صورة توضيحية"` notice. Set to `true` only after confirming the photos in `public/images/projects/` represent the exact listed projects.

---

## Design System & Motion Engine

- **Brand palette**: `sand-50` (`#FBF7F1`), `sand-100` (`#F3EADD`), `ink` (`#1F1A16`), `stone` (`#6B6057`), `terracotta` (`#C2491D`), `terracotta-deep` (`#8E3315`), `accent-light` (`#E8845C`), `muted-on-ink` (`#B8AEA3`), `sky` (`#1793D4` decorative/focus only).
- **Fonts**: `Plus Jakarta Sans` (English, weights `300, 400, 500, 600, 700`) and `IBM Plex Sans Arabic` (Arabic, `400, 600`).
- **Motion stack**: `gsap` + `ScrollTrigger` (`@gsap/react`) and `lenis` under `src/lib/motion/`. No other runtime animation library is imported.
- **Pinned sequences**: Desktop (`>= 1024px`) with `prefers-reduced-motion: no-preference` only. Home has two pinned sequences (`HomeHero` `+=80%`, `HomePillars` `+=100%`). All mobile/tablet and reduced-motion users receive static unpinned layouts.
- **Page transitions**: Ink curtain wipe (`src/components/ui/PageTransition.tsx`), mirrored for RTL, skipped when reduced motion is enabled.

---

## Routes & Localization

- **English** (`lang="en" dir="ltr"`): `/`, `/services`, `/projects`, `/about`, `/quality`, `/quality-approach`, `/contact`, `/privacy-policy`, `/terms-conditions`
- **Arabic** (`lang="ar" dir="rtl"`): `/ar`, `/ar/services`, `/ar/projects`, `/ar/about`, `/ar/quality`, `/ar/quality-approach`, `/ar/contact`, `/ar/privacy-policy`, `/ar/terms-conditions`
- Legacy service anchors `/services#01-general-contracting` through `#06-project-execution` and pillar anchors `#pillar-property-management`, `#pillar-construction-contracting`, `#pillar-general-maintenance` are preserved.

---

## Contact Form Behavior

Zero server-side email service is invoked by the contact form. On valid submission (with the `botField` honeypot empty), `components/ContactForm.tsx` prepares:
- A prefilled **WhatsApp** link (`https://wa.me/971504754070?text=...`)
- A prefilled **Email (`mailto:`)** link (`mailto:info@aqarland.ae?subject=...&body=...`)
- Direct `tel:` links remain available alongside the form.

*(The legacy `/api/contact` route file remains untouched in the workspace but is not called by the redesigned UI.)*

---

## Media Slots Registry (`src/config/media.ts`)

| Slot ID | Aspect Ratio | Section | Active Kind / Source | Art Fallback |
| --- | --- | --- | --- | --- |
| `home-hero-arch` | `4/5` | Home / Pinned Hero | `image` — `/images/hero/aqar-land-hero.jpg` | `arch-field` |
| `home-intro-art` | `16/10` | Home / Editorial Intro | `art` — inline SVG | `villa-elevation` |
| `home-pillar-property` | `4/3` | Home / Pinned Pillars (01) | `art` — inline SVG | `arch-field` |
| `home-pillar-construction` | `4/3` | Home / Pinned Pillars (02) | `image` — `/images/services/general-contracting.jpg` | `brick-course` |
| `home-pillar-maintenance` | `4/3` | Home / Pinned Pillars (03) | `image` — `/images/services/building-maintenance.jpg` | `blueprint-grid` |
| `service-general-contracting` | `4/3` | Services & Home Hover List / General Contracting | `image` — `/images/services/general-contracting.jpg` | `brick-course` |
| `service-building-maintenance` | `4/3` | Services & Home Hover List / Building Maintenance | `image` — `/images/services/building-maintenance.jpg` | `blueprint-grid` |
| `service-support-services` | `4/3` | Services & Home Hover List / Support Services | `image` — `/images/services/support-services.jpg` | `lattice` |
| `service-project-management` | `4/3` | Services & Home Hover List / Project Management | `image` — `/images/services/project-management.jpg` | `plan` |
| `service-design-structural` | `4/3` | Services & Home Hover List / Design & Structural Analysis | `image` — `/images/services/design-structural.jpg` | `blueprint-grid` |
| `service-project-execution` | `4/3` | Services & Home Hover List / Project Execution | `image` — `/images/services/project-execution.jpg` | `villa-elevation` |
| `project-card-01` | `4/3` | Projects & Home / Villa Card 01 | `image` — `/images/projects/aqar-land-villa-01.jpg` | `villa-elevation` |
| `project-card-02` | `4/3` | Projects & Home / Villa Card 02 | `image` — `/images/projects/aqar-land-villa-02.jpg` | `arch-field` |
| `project-card-03` | `4/3` | Projects & Home / Villa Card 03 | `image` — `/images/projects/aqar-land-villa-03.jpg` | `brick-course` |
| `project-card-04` | `4/3` | Projects / Villa Card 04 | `image` — `/images/projects/aqar-land-villa-04.jpg` | `plan` |
| `project-card-05` | `4/3` | Projects / Villa Card 05 | `image` — `/images/projects/aqar-land-villa-05.jpg` | `lattice` |
| `project-card-06` | `4/3` | Projects / Villa Card 06 | `image` — `/images/projects/aqar-land-villa-06.jpg` | `blueprint-grid` |
| `project-card-07` | `4/3` | Projects / Villa Card 07 | `image` — `/images/projects/aqar-land-villa-07.jpg` | `villa-elevation` |
| `project-card-08` | `4/3` | Projects / Villa Card 08 | `image` — `/images/projects/aqar-land-villa-08.jpg` | `arch-field` |
| `about-hq-arch` | `4/5` | About / Corporate Identity Arch | `image` — `/images/about/about-hq.jpg` | `arch-field` |
| `quality-supervision` | `16/10` | Quality / Site Supervision & Safety | `image` — `/images/quality/site-supervision.jpg` | `plan` |
| `closing-art` | `4/5` | Global / Closing Band Decorative Art | `art` — inline SVG | `brick-course` |

---

## Local Development & Verification

```bash
npm install
npm run dev
```

Run tests, lint, typecheck, and production build:

```bash
npx --yes tsx --test src/data/projects.test.ts src/config/media.test.ts
npm run lint
npx tsc --noEmit
npm run build
```
