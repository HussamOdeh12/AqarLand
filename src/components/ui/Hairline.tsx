import React from 'react';

interface HairlineProps {
  onDark?: boolean;
  className?: string;
}

export function Hairline({ onDark = false, className = '' }: HairlineProps) {
  return (
    <div
      data-hairline
      aria-hidden="true"
      className={`h-px w-full ${
        onDark ? 'bg-[#F3EADD]/14' : 'bg-[#1F1A16]/14 dark:bg-[#F3EADD]/14'
      } ${className}`}
    />
  );
}
