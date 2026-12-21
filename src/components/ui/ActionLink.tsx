'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface ActionLinkProps {
  href: string;
  isAr: boolean;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'ghost-on-dark';
  className?: string;
}

export function ActionLink({
  href,
  isAr,
  children,
  variant = 'primary',
  className = '',
}: ActionLinkProps) {
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const nudgeClass = isAr
    ? 'transition-transform duration-200 group-hover:-translate-x-1'
    : 'transition-transform duration-200 group-hover:translate-x-1';

  const variantClasses: Record<NonNullable<ActionLinkProps['variant']>, string> = {
    primary:
      'min-h-[48px] inline-flex items-center gap-2.5 rounded-[12px] bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors',
    secondary:
      'min-h-[48px] inline-flex items-center gap-2.5 rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 bg-transparent px-6 py-3 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors',
    ghost:
      'min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] editorial-underline',
    'ghost-on-dark':
      'min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#E8845C] editorial-underline',
  };

  return (
    <Link href={href} className={`group ${variantClasses[variant]} ${className}`}>
      <span>{children}</span>
      <ArrowIcon className={`h-4 w-4 shrink-0 ${nudgeClass}`} strokeWidth={1.75} />
    </Link>
  );
}
