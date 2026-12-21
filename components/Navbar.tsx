'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import { useTheme } from '@/lib/theme-context';
import { BRAND } from '@/src/config/brand';
import { NAV_ITEMS, getLocalizedPath } from '@/src/data/content';
import { Sun, Moon, Menu, X, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname() || '/';
  const { lang, isAr, getSwitchHref } = useLanguage();
  const { toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/' || pathname === '/ar';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const homeHref = getLocalizedPath('/', lang);
  const contactHref = getLocalizedPath('/contact', lang);
  const switchEnHref = getSwitchHref('en');
  const switchArHref = getSwitchHref('ar');

  const themeLabel = isAr ? 'تبديل الوضع الداكن والنهاري' : 'Toggle dark mode';

  const headerSurfaceClass =
    isHome && !scrolled && !mobileMenuOpen
      ? 'bg-transparent border-transparent'
      : 'bg-[#FBF7F1]/95 dark:bg-[#1F1A16]/95 border-[#E3D7C7] dark:border-[#3D332B] backdrop-blur-md shadow-xs';

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${headerSurfaceClass}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href={homeHref}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-2"
            aria-label={isAr ? 'عقار لاند — الصفحة الرئيسية' : 'Aqar Land — Home'}
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-6 items-end justify-center rounded-t-full rounded-b-sm bg-[#C2491D] dark:bg-[#E8845C] p-1"
            >
              <span className="h-3 w-2.5 rounded-t-full bg-[#FBF7F1] dark:bg-[#1F1A16]" />
            </span>
            <span className="flex items-baseline gap-2.5">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD]">
                {BRAND.displayEn}
              </span>
              <span className="font-arabic text-base sm:text-lg font-semibold text-[#8E3315] dark:text-[#E8845C]">
                {BRAND.displayAr}
              </span>
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-7"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Main Navigation'}
          >
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedPath(item.path, lang);
              const isActive =
                item.path === '/'
                  ? pathname === '/' || pathname === '/ar'
                  : pathname === href ||
                    pathname.startsWith(`${href}/`) ||
                    (item.path === '/quality' &&
                      (pathname === '/quality-approach' || pathname === '/ar/quality-approach'));

              return (
                <Link
                  key={item.key}
                  href={href}
                  className={`whitespace-nowrap shrink-0 text-sm py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-4 ${
                    isActive
                      ? 'border-[#C2491D] dark:border-[#E8845C] text-[#8E3315] dark:text-[#E8845C] font-semibold'
                      : 'border-transparent text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                  }`}
                >
                  {isAr ? item.labelAr : item.labelEn}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Controls & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop/Tablet Locale Switcher EN | العربية */}
            <div
              role="group"
              aria-label={isAr ? 'اختيار اللغة' : 'Language selection'}
              className="hidden sm:inline-flex items-center rounded-xl border border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/60 dark:bg-[#2B241E] p-1"
            >
              <Link
                href={switchEnHref}
                lang="en"
                hrefLang="en"
                className={`min-h-[34px] inline-flex items-center px-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1793D4] ${
                  !isAr
                    ? 'bg-[#C2491D] text-white'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
                aria-current={!isAr ? 'page' : undefined}
              >
                EN
              </Link>
              <Link
                href={switchArHref}
                lang="ar"
                hrefLang="ar"
                className={`min-h-[34px] inline-flex items-center px-2.5 text-xs font-semibold rounded-lg font-arabic transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1793D4] ${
                  isAr
                    ? 'bg-[#C2491D] text-white'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
                aria-current={isAr ? 'page' : undefined}
              >
                العربية
              </Link>
            </div>

            {/* Compact Mobile Locale Switch (<640px) */}
            <Link
              href={isAr ? switchEnHref : switchArHref}
              className="flex sm:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E3D7C7] dark:border-[#3D332B] px-2.5 text-xs font-semibold text-[#1F1A16] dark:text-[#F3EADD] focus-visible:outline-2 focus-visible:outline-[#1793D4]"
              aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              {isAr ? 'EN' : 'العربية'}
            </Link>

            {/* Theme Toggle */}
            <button
              id="nav-theme-toggle"
              type="button"
              onClick={toggleTheme}
              className="min-h-[44px] min-w-[44px] sm:min-h-[42px] sm:min-w-[42px] inline-flex items-center justify-center rounded-xl border border-[#E3D7C7] dark:border-[#3D332B] sm:bg-[#F3EADD]/60 sm:dark:bg-[#2B241E] text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
              aria-label={themeLabel}
              title={themeLabel}
            >
              <Moon className="h-4 w-4 dark:hidden" strokeWidth={1.75} />
              <Sun className="h-4 w-4 hidden dark:block" strokeWidth={1.75} />
            </button>

            {/* Primary CTA (>=640px) */}
            <Link
              id="nav-cta-start-project"
              href={contactHref}
              className="hidden sm:inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#C2491D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-2"
            >
              <span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
            </Link>

            {/* Single Mobile / Tablet Menu Trigger (<xl) */}
            <button
              id="nav-mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E3D7C7] dark:border-[#3D332B] text-[#1F1A16] dark:text-[#F3EADD] focus-visible:outline-2 focus-visible:outline-[#1793D4]"
              aria-label={mobileMenuOpen ? (isAr ? 'إغلاق القائمة' : 'Close menu') : (isAr ? 'فتح القائمة' : 'Open menu')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Accessible Mobile/Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'قائمة الموقع' : 'Site navigation menu'}
          className="xl:hidden fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto bg-[#FBF7F1] dark:bg-[#1F1A16] border-t border-[#E3D7C7] dark:border-[#3D332B] px-6 py-8 flex flex-col justify-between"
        >
          <nav className="flex flex-col space-y-2" aria-label={isAr ? 'القائمة المتنقلة' : 'Mobile Navigation'}>
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedPath(item.path, lang);
              const isActive =
                item.path === '/'
                  ? pathname === '/' || pathname === '/ar'
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={item.key}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[48px] flex items-center justify-between px-3 rounded-xl text-base font-medium border-b border-[#E3D7C7]/60 dark:border-[#3D332B]/70 focus-visible:outline-2 focus-visible:outline-[#1793D4] ${
                    isActive
                      ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold bg-[#F3EADD]/60 dark:bg-[#2B241E]'
                      : 'text-[#1F1A16] dark:text-[#F3EADD]'
                  }`}
                >
                  <span>{isAr ? item.labelAr : item.labelEn}</span>
                  <ArrowIcon className="h-4 w-4 opacity-60" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E] p-2">
              <Link
                href={switchEnHref}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex-1 inline-flex items-center justify-center rounded-lg text-sm font-semibold ${
                  !isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                English
              </Link>
              <Link
                href={switchArHref}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex-1 inline-flex items-center justify-center rounded-lg text-sm font-semibold font-arabic ${
                  isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                العربية
              </Link>
            </div>

            <Link
              href={contactHref}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] flex w-full items-center justify-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
            >
              <span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
