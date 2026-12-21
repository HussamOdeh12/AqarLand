'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion, registerMotionPlugins } from './core';

interface MotionContextValue {
  stopLenis: () => void;
  startLenis: () => void;
  scrollToTop: () => void;
  scrollToTarget: (target: string | HTMLElement) => void;
  refreshScrollTrigger: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  stopLenis: () => {},
  startLenis: () => {},
  scrollToTop: () => {},
  scrollToTarget: () => {},
  refreshScrollTrigger: () => {},
});

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const locksRef = useRef(0);

  const stopLenis = useCallback(() => {
    locksRef.current += 1;
    lenisRef.current?.stop();
  }, []);

  const startLenis = useCallback(() => {
    locksRef.current = Math.max(0, locksRef.current - 1);
    if (locksRef.current === 0) {
      lenisRef.current?.start();
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const scrollToTarget = useCallback((target: string | HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -96 });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  const refreshScrollTrigger = useCallback(() => {
    if (typeof window === 'undefined') return;
    registerMotionPlugins();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    registerMotionPlugins();
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    const handleScroll = () => ScrollTrigger.update();
    lenis.on('scroll', handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh after fonts settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger on route/locale change and honor URL hashes
  useEffect(() => {
    registerMotionPlugins();
    const timer = window.setTimeout(() => {
      const hash = window.location.hash;
      if (hash) {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -120, immediate: true });
          } else {
            el.scrollIntoView({ behavior: 'auto' });
          }
        }
      }
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <MotionContext.Provider
      value={{ stopLenis, startLenis, scrollToTop, scrollToTarget, refreshScrollTrigger }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
