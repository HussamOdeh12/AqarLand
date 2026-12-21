# Aqar Land (`عقار لاند`) — Project Rules

This document records the permanent rules governing every design, engineering, copy, and motion decision in the Aqar Land bilingual website.

## 1. Workflow
- Before each task, re-read `docs/PROJECT_RULES.md` and the files to be touched. Inspect existing code first and reuse it.
- Preserve existing content, data, translations, routes, SEO metadata, and brand identity.
- After each task, run lint, typecheck, and a production build; fix every error; keep the app buildable.
- Never fabricate facts, statistics, testimonials, certifications, licences, awards, client names, prices, or contact details.
- Do not copy any third-party brand's logo, copy, photography, fonts, or code.

## 2. Stack
- Next.js App Router, TypeScript, Tailwind CSS v4, `next/font`, `next/image`.
- Animation libraries: **only** `gsap` (core + `ScrollTrigger`, via `@gsap/react` `useGSAP`) and `lenis`. No other animation library in runtime bundles.
- No paid or metered services, API keys, analytics, databases, or hotlinked external assets.

## 3. Code Structure
- Small focused files (under ~250 lines where practical).
- Motion engine: `src/lib/motion/`
- Shared UI: `src/components/ui/`
- Media wrapper: `src/components/media/`
- Generative illustrations: `src/components/illustrations/`
- No hard-coded user-facing strings inside components: use EN/AR dictionaries in `src/data/`.
- Keep `README.md` current, including the full MediaSlot table.

## 4. Bilingual Rules
- English at root paths (`/`), Arabic under `/ar` with identical structure.
- `<html lang>` and `<html dir>` set per locale (`en`/`ltr`, `ar`/`rtl`).
- Logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`), mirrored directional icons and animations, Latin digits (`tabular-nums`).
- Natural Modern Standard Arabic, flagged in `README.md` for native review.
- Arabic display headings: no negative letter-spacing, line-height `~1.25`, slightly smaller scale than English, no uppercase transform.
- Language toggle preserves the current page path and query parameters.

## 5. Zero Cost
- Free fonts already in use only (`Plus Jakarta Sans` and `IBM Plex Sans Arabic`).
- Contact stays WhatsApp (`wa.me`), `tel:`, and `mailto:` based. No server-side email dispatch.

## 6. Brand Identity (Immutable Tokens)
- `sand-50`: `#FBF7F1` (page background)
- `sand-100`: `#F3EADD` (alt bands, soft cards)
- `ink`: `#1F1A16` (primary text and ALL dark sections)
- `stone`: `#6B6057` (muted text on sand)
- `terracotta`: `#C2491D` (buttons, bullets, large shapes; white text on it is 4.92:1; never small text on sand-100)
- `terracotta-deep`: `#8E3315` (small accent text on sand)
- `accent-light`: `#E8845C` (accent on ink)
- `muted-on-ink`: `#B8AEA3` (muted text on ink)
- `sky`: `#1793D4` (decorative / focus accent only, never body text)
- Brick pattern (running bond) is allowed inside generative art only — **never behind text**.
- Signature image mask: arch-topped frame. Button radius: `12px`. Primary buttons: terracotta.

## 7. Design Language
- Hero display: `clamp(52px, 9vw, 130px)`, weight `500`, line-height `0.95`, tracking `-0.04em` (EN).
- Section headings: `clamp(32px, 4vw, 56px)`.
- Stat numbers: `clamp(56px, 6vw, 80px)`, weight `300`.
- Eyebrows: `12–13px` uppercase (EN), tracking `0.06em`, preceded by a `6px` terracotta square.
- Body: `16–18px`.
- Full-bleed sections, page padding `clamp(16px, 4vw, 80px)`, 12-column grid, vertical rhythm `96–160px` desktop.
- Thin hairlines (`ink` at 14% opacity) instead of heavy boxed cards. Soft cards `12–16px` radius, zero drop shadows.
- Header: fixed floating glass pill (sand ~70% opacity, backdrop blur ~24px, 16px radius) with logo, nav, mega-menus, EN|العربية toggle, theme toggle, terracotta CTA.
- Media: every large visual is a `MediaSlot` (stable ID, aspect ratio, kind `image | video | art`). Never caption any image as a specific project unless verified. Gradient scrim under all text placed over media (≥ 4.5:1 contrast).

## 8. Motion & Interaction
- One motion module registers `gsap` and `ScrollTrigger` once, initializes Lenis, and syncs Lenis via `gsap.ticker`.
- Tokens: durations `0.2 / 0.4 / 0.8 / 1.2 s`; eases `power3.out`, `expo.out`; stagger `0.06`.
- Hooks: `useLineReveal`, `useImageReveal`, `useCountUp`, `useHairlineDraw`, `usePinnedSequence`.
- All scroll animation inside `useGSAP` with scope and cleanup.
- `gsap.matchMedia`: pinned & scrubbed sequences ONLY at `(min-width: 1024px)` and `(prefers-reduced-motion: no-preference)`.
- Max 2 pinned sequences per page, each ≤ ~200% viewport height.
- Lenis disabled when `prefers-reduced-motion: reduce`, stopped while menus/dialogs are open.
- Ink curtain page transition (~600 ms), skipped on reduced-motion; resets scroll and moves focus to `<main>` heading.
- Animate only `transform`, `opacity`, `clip-path`. Mirror directional motion for RTL.

## 9. Quality Bar
- WCAG 2.2 AA, visible focus rings, skip link, semantic landmarks, one `<h1>` per page per locale, keyboard-operable mega-menus/lists, 44px tap targets, zero console errors.
- Responsive at 360, 768, 1280, and 1920px.
