import React, { Suspense } from 'react';
import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';
import '@/app/globals.css';
import { ThemeProvider } from '@/lib/theme-context';
import { LanguageProvider } from '@/lib/language-context';
import { LenisProvider } from '@/src/lib/motion/LenisProvider';
import PageTransition from '@/src/components/ui/PageTransition';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { getCopy } from '@/src/data/i18n';
import type { Locale } from '@/src/data/content';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600'],
  variable: '--font-arabic',
  display: 'swap',
});

export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const isAr = locale === 'ar';
  const copy = getCopy(locale);

  return (
    <html
      lang={locale}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`${plusJakarta.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('aqar_theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <JsonLd locale={locale} />
      </head>
      <body
        suppressHydrationWarning
        className={`min-h-screen flex flex-col bg-[#FBF7F1] text-[#1F1A16] dark:bg-[#1F1A16] dark:text-[#F3EADD] ${
          isAr ? 'font-arabic leading-[1.75]' : 'font-sans leading-relaxed'
        }`}
      >
        <ThemeProvider>
          <Suspense fallback={null}>
            <LanguageProvider initialLocale={locale}>
              <LenisProvider>
                <div className="flex min-h-screen flex-col">
                  <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[130] focus:rounded-[12px] focus:px-4 focus:py-2.5 focus:bg-[#C2491D] focus:text-white text-xs font-semibold"
                  >
                    {copy.brand.skipToContent}
                  </a>
                  <Navbar />
                  <main id="main-content" className="flex-1">
                    {children}
                  </main>
                  <Footer />
                  <PageTransition />
                </div>
              </LenisProvider>
            </LanguageProvider>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
