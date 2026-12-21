'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { getMediaSlot } from '@/src/config/media';
import type { Locale } from '@/src/data/content';
import { ArtComposition } from '@/src/components/illustrations/ArtComposition';

interface MediaSlotProps {
  id: string;
  locale: Locale;
  arch?: boolean;
  scrim?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  zoomOnHover?: boolean;
  aspectClassName?: string;
  children?: React.ReactNode;
}

export function MediaSlot({
  id,
  locale,
  arch = false,
  scrim = false,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw',
  className = '',
  zoomOnHover = false,
  aspectClassName,
  children,
}: MediaSlotProps) {
  const slot = getMediaSlot(id);
  const [imgFailed, setImgFailed] = useState(false);
  const isAr = locale === 'ar';
  const alt = isAr ? slot.altAr : slot.altEn;

  const shapeClass = arch ? 'arch-mask' : 'rounded-2xl';
  const aspectStyle = aspectClassName ? undefined : { aspectRatio: slot.aspectRatio };

  const shouldRenderArt = slot.kind === 'art' || !slot.src || imgFailed;

  return (
    <div
      data-media-slot={slot.id}
      style={aspectStyle}
      className={`relative w-full overflow-hidden bg-[#1F1A16] ${shapeClass} ${
        aspectClassName ?? ''
      } ${className}`}
    >
      {shouldRenderArt ? (
        <div className={`h-full w-full ${zoomOnHover ? 'media-zoom-target' : ''}`}>
          <ArtComposition variant={slot.artFallback} />
        </div>
      ) : slot.kind === 'video' ? (
        <video
          src={slot.src}
          poster={slot.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          className={`h-full w-full object-cover ${zoomOnHover ? 'media-zoom-target' : ''}`}
        />
      ) : (
        <Image
          src={slot.src!}
          alt={alt}
          fill
          priority={priority || slot.priority}
          sizes={sizes}
          loading={priority || slot.priority ? undefined : 'lazy'}
          onError={() => setImgFailed(true)}
          className={`object-cover object-center ${zoomOnHover ? 'media-zoom-target' : ''}`}
        />
      )}

      {scrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1A16]/85 via-[#1F1A16]/35 to-transparent"
        />
      )}

      {children}
    </div>
  );
}
