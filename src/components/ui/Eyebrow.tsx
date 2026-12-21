import React from 'react';

interface EyebrowProps {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}

/**
 * 12-13px eyebrow preceded by a crisp 6px terracotta square.
 */
export function Eyebrow({ children, onDark = false, className = '' }: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 eyebrow-label ${
        onDark ? 'text-[#E8845C]' : 'text-[#8E3315] dark:text-[#E8845C]'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 ${
          onDark ? 'bg-[#E8845C]' : 'bg-[#C2491D] dark:bg-[#E8845C]'
        }`}
      />
      <span>{children}</span>
    </p>
  );
}
