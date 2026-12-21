'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, prefersReducedMotion, registerMotionPlugins } from '@/src/lib/motion/core';
import { useMotion } from '@/src/lib/motion/LenisProvider';

/**
 * Ink curtain wipe between routes (~600ms total), skipped on reduced motion.
 * Never blocks navigation; resets scroll (when no hash) and focuses the main heading.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const { scrollToTop } = useMotion();
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    registerMotionPlugins();
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const curtain = curtainRef.current;
    const resetAndFocus = () => {
      if (!window.location.hash) {
        scrollToTop();
      }
      const h1 = document.querySelector<HTMLElement>('main h1');
      if (h1) {
        h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    };

    if (!curtain || prefersReducedMotion()) {
      resetAndFocus();
      return;
    }

    const isRtl = document.documentElement.dir === 'rtl';
    gsap.killTweensOf(curtain);
    const tl = gsap.timeline();
    tl.set(curtain, {
      scaleX: 0,
      transformOrigin: isRtl ? 'right center' : 'left center',
      opacity: 1,
    })
      .to(curtain, {
        scaleX: 1,
        duration: 0.26,
        ease: 'power3.in',
        onComplete: resetAndFocus,
      })
      .set(curtain, {
        transformOrigin: isRtl ? 'left center' : 'right center',
      })
      .to(curtain, {
        scaleX: 0,
        duration: 0.34,
        ease: 'expo.out',
      })
      .set(curtain, { opacity: 0 });

    return () => {
      tl.kill();
    };
  }, [pathname, scrollToTop]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] bg-[#1F1A16] opacity-0 origin-left"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
