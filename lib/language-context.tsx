'use client';

import React, { createContext, useContext } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Locale } from '@/src/data/content';

interface LanguageContextType {
  lang: Locale;
  isAr: boolean;
  setLang: (lang: Locale) => void;
  toggleLang: () => void;
  getSwitchHref: (targetLocale: Locale) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  isAr: false,
  setLang: () => {},
  toggleLang: () => {},
  getSwitchHref: () => '/',
});

export function stripLocalePrefix(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  if (pathname === '/ar' || pathname === '/ar/') return '/';
  if (pathname.startsWith('/ar/')) return pathname.slice(3);
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname;
}

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const router = useRouter();

  const lang: Locale = pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : initialLocale;
  const isAr = lang === 'ar';

  const getSwitchHref = (targetLocale: Locale): string => {
    const basePath = stripLocalePrefix(pathname);
    const localizedBase = targetLocale === 'ar' ? (basePath === '/' ? '/ar' : `/ar${basePath}`) : basePath;
    const query = searchParams?.toString();
    return query ? `${localizedBase}?${query}` : localizedBase;
  };

  const setLang = (nextLang: Locale) => {
    router.push(getSwitchHref(nextLang));
  };

  const toggleLang = () => {
    setLang(isAr ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider value={{ lang, isAr, setLang, toggleLang, getSwitchHref }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
