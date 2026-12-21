'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import { useTheme } from '@/lib/theme-context';
import { NAV_ITEMS, getLocalizedPath } from '@/src/data/content';
import { getCopy } from '@/src/data/i18n';
import { useMotion } from '@/src/lib/motion';
import { Logo } from '@/src/components/ui/Logo';
import { MegaMenu } from '@/src/components/ui/MegaMenu';
import { Sun, Moon, Menu, X, ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname() || '/';
  const { lang, isAr, getSwitchHref } = useLanguage();
  const { toggleTheme } = useTheme();
  const { stopLenis, startLenis } = useMotion();
  const copy = getCopy(lang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'services' | 'company' | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;
    stopLenis();
    return () => startLenis();
  }, [mobileMenuOpen, stopLenis, startLenis]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const homeHref = getLocalizedPath('/', lang);
  const contactHref = getLocalizedPath('/contact', lang);
  const switchEnHref = getSwitchHref('en');
  const switchArHref = getSwitchHref('ar');

  const isNavActive = (path: string) => {
    const href = getLocalizedPath(path, lang);
    if (path === '/') return pathname === '/' || pathname === '/ar';
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      (path === '/quality' &&
        (pathname === '/quality-approach' || pathname === '/ar/quality-approach'))
    );
  };

  return (
    <>
      <header className="fixed inset-x-0 top-3 sm:top-4 z-50 px-3 sm:px-5 lg:px-8 pointer-events-none">
        <div ref={wrapperRef} className="mx-auto max-w-[1440px] pointer-events-auto">
          <div className="glass-pill flex h-16 sm:h-[68px] items-center justify-between gap-2 sm:gap-3 rounded-2xl px-3 sm:px-6">
            {/* Brand */}
            <Link
              href={homeHref}
              className="rounded-md py-1 shrink-0"
              aria-label={copy.brand.homeAria}
            >
              <Logo compactMobile activeLang={lang} />
            </Link>

            {/* Desktop Nav with Mega-Menus */}
            <nav
              className="hidden xl:flex items-center gap-6"
              aria-label={copy.nav.ariaLabel}
            >
              <Link
                href={getLocalizedPath('/', lang)}
                className={`whitespace-nowrap shrink-0 text-sm py-1 editorial-underline transition-colors ${
                  isNavActive('/')
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                {isAr ? 'الرئيسية' : 'Home'}
              </Link>

              <button
                type="button"
                aria-expanded={activeMenu === 'services'}
                onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 text-sm py-1 transition-colors cursor-pointer ${
                  isNavActive('/services') || activeMenu === 'services'
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                <span>{isAr ? 'خدماتنا' : 'Services'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMenu === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <Link
                href={getLocalizedPath('/projects', lang)}
                className={`whitespace-nowrap shrink-0 text-sm py-1 editorial-underline transition-colors ${
                  isNavActive('/projects')
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                {isAr ? 'المشاريع' : 'Projects'}
              </Link>

              <button
                type="button"
                aria-expanded={activeMenu === 'company'}
                onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 text-sm py-1 transition-colors cursor-pointer ${
                  isNavActive('/about') || isNavActive('/quality') || activeMenu === 'company'
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                <span>{isAr ? 'المؤسسة' : 'Company'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMenu === 'company' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <Link
                href={getLocalizedPath('/quality', lang)}
                className={`whitespace-nowrap shrink-0 text-sm py-1 editorial-underline transition-colors ${
                  isNavActive('/quality')
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                {isAr ? 'الجودة' : 'Quality'}
              </Link>

              <Link
                href={contactHref}
                className={`whitespace-nowrap shrink-0 text-sm py-1 editorial-underline transition-colors ${
                  isNavActive('/contact')
                    ? 'text-[#8E3315] dark:text-[#E8845C] font-semibold'
                    : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                }`}
              >
                {isAr ? 'اتصل بنا' : 'Contact'}
              </Link>
            </nav>

            {/* Controls & CTA */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <div
                role="group"
                aria-label={copy.nav.languageGroupAria}
                className="hidden sm:inline-flex items-center rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD]/70 dark:bg-[#2B241E]/80 p-1"
              >
                <Link
                  href={switchEnHref}
                  lang="en"
                  hrefLang="en"
                  className={`min-h-[34px] inline-flex items-center px-2.5 text-xs font-semibold rounded-[8px] transition-colors whitespace-nowrap ${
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
                  className={`min-h-[34px] inline-flex items-center px-2.5 text-xs font-semibold rounded-[8px] font-arabic transition-colors whitespace-nowrap ${
                    isAr
                      ? 'bg-[#C2491D] text-white'
                      : 'text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]'
                  }`}
                  aria-current={isAr ? 'page' : undefined}
                >
                  العربية
                </Link>
              </div>

              <Link
                href={isAr ? switchEnHref : switchArHref}
                className="flex sm:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 px-2.5 text-xs font-semibold text-[#1F1A16] dark:text-[#F3EADD] whitespace-nowrap"
                aria-label={copy.nav.switchToOtherAria}
              >
                {isAr ? 'EN' : 'العربية'}
              </Link>

              <button
                id="nav-theme-toggle"
                type="button"
                onClick={toggleTheme}
                className="min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] inline-flex items-center justify-center rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors cursor-pointer"
                aria-label={copy.nav.toggleTheme}
                title={copy.nav.toggleTheme}
              >
                <Moon className="h-4 w-4 dark:hidden" strokeWidth={1.75} />
                <Sun className="h-4 w-4 hidden dark:block" strokeWidth={1.75} />
              </button>

              <Link
                id="nav-cta-start-project"
                href={contactHref}
                className="group hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#C2491D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.nav.startProject}</span>
                <ArrowIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isAr ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                  }`}
                  strokeWidth={1.75}
                />
              </Link>

              <button
                id="nav-mobile-menu-toggle"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] inline-flex items-center justify-center rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 text-[#1F1A16] dark:text-[#F3EADD] cursor-pointer"
                aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <MegaMenu activeMenu={activeMenu} lang={lang} onClose={() => setActiveMenu(null)} />
        </div>
      </header>

      {/* Accessible Full-Screen Mobile/Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.nav.drawerAriaLabel}
          className="xl:hidden fixed inset-0 z-40 overflow-y-auto bg-[#FBF7F1] dark:bg-[#1F1A16] px-6 pt-28 pb-10 flex flex-col justify-between"
        >
          <nav className="flex flex-col" aria-label={copy.nav.mobileAriaLabel}>
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedPath(item.path, lang);
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.key}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[54px] flex items-center justify-between border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 text-xl font-medium ${
                    active ? 'text-[#8E3315] dark:text-[#E8845C]' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                  }`}
                >
                  <span>{isAr ? item.labelAr : item.labelEn}</span>
                  <ArrowIcon className="h-5 w-5 opacity-55" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 space-y-4">
            <div className="flex items-center gap-2 rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#F3EADD] dark:bg-[#2B241E] p-1.5">
              <Link
                href={switchEnHref}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex-1 inline-flex items-center justify-center rounded-[8px] text-sm font-semibold ${
                  !isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                English
              </Link>
              <Link
                href={switchArHref}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex-1 inline-flex items-center justify-center rounded-[8px] text-sm font-semibold font-arabic ${
                  isAr ? 'bg-[#C2491D] text-white' : 'text-[#1F1A16] dark:text-[#F3EADD]'
                }`}
              >
                العربية
              </Link>
            </div>

            <Link
              href={contactHref}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#C2491D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
            >
              <span>{copy.nav.startProject}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
