import React from 'react';
import { BRAND } from '@/src/config/brand';

interface LogoProps {
  onDark?: boolean;
  compactMobile?: boolean;
  activeLang?: 'en' | 'ar';
  className?: string;
}

/**
 * Reusable Aqar Land house-arch logo mark with English & Arabic wordmark.
 * On narrow screens (<440px) when compactMobile is true, displays only the active locale wordmark to avoid clipping.
 */
export function Logo({
  onDark = false,
  compactMobile = false,
  activeLang = 'en',
  className = '',
}: LogoProps) {
  const enVisibility =
    compactMobile && activeLang === 'ar' ? 'hidden min-[440px]:inline' : 'inline';
  const arVisibility =
    compactMobile && activeLang === 'en' ? 'hidden min-[440px]:inline' : 'inline';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <span
        aria-hidden="true"
        className={`flex h-7 w-6 items-end justify-center rounded-t-full rounded-b-sm p-1 ${
          onDark ? 'bg-[#E8845C]' : 'bg-[#C2491D] dark:bg-[#E8845C]'
        }`}
      >
        <span
          className={`h-3 w-2.5 rounded-t-full ${
            onDark ? 'bg-[#1F1A16]' : 'bg-[#FBF7F1] dark:bg-[#1F1A16]'
          }`}
        />
      </span>
      <span className="flex items-baseline gap-2 sm:gap-2.5">
        <span
          className={`${enVisibility} text-base sm:text-xl font-semibold tracking-tight ${
            onDark ? 'text-[#F3EADD]' : 'text-[#1F1A16] dark:text-[#F3EADD]'
          }`}
        >
          {BRAND.displayEn}
        </span>
        <span
          className={`${arVisibility} font-arabic text-base sm:text-lg font-semibold ${
            onDark ? 'text-[#E8845C]' : 'text-[#8E3315] dark:text-[#E8845C]'
          }`}
        >
          {BRAND.displayAr}
        </span>
      </span>
    </span>
  );
}
