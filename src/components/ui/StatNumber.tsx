'use client';

import React, { useRef } from 'react';
import { useCountUp } from '@/src/lib/motion';

interface StatNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function StatNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: StatNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useCountUp(ref, value, { decimals, prefix, suffix });

  const initialText = `${prefix}${decimals > 0 ? value.toFixed(decimals) : value}${suffix}`;

  return (
    <span ref={ref} dir="ltr" className={`heading-stat inline-block ${className}`}>
      {initialText}
    </span>
  );
}
