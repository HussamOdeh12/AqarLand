'use client';

import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import {
  DESKTOP_MOTION_QUERY,
  MOTION_DURATIONS,
  MOTION_EASES,
  MOTION_STAGGER,
  REDUCED_OFF_QUERY,
  getDirectionalSign,
  gsap,
  registerMotionPlugins,
} from './core';

/**
 * Reveals lines/headings using clip-path + translateY.
 * Content remains visible if reduced motion is enabled.
 */
export function useLineReveal(
  scopeRef: RefObject<HTMLElement | null>,
  selector = '[data-line-reveal]',
  options?: { immediate?: boolean; delay?: number }
) {
  useGSAP(
    () => {
      registerMotionPlugins();
      const mm = gsap.matchMedia();
      mm.add(REDUCED_OFF_QUERY, () => {
        const targets = scopeRef.current?.querySelectorAll(selector);
        if (!targets || targets.length === 0) return;

        if (options?.immediate) {
          gsap.fromTo(
            targets,
            { yPercent: 28, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
            {
              yPercent: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: MOTION_DURATIONS.slow,
              ease: MOTION_EASES.expo,
              stagger: MOTION_STAGGER,
              delay: options.delay ?? 0,
              clearProps: 'clipPath',
            }
          );
          return;
        }

        gsap.fromTo(
          targets,
          { yPercent: 24, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION_DURATIONS.slow,
            ease: MOTION_EASES.out,
            stagger: MOTION_STAGGER,
            scrollTrigger: {
              trigger: scopeRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [selector, options?.immediate, options?.delay] }
  );
}

/**
 * Clip-path reveal for MediaSlot wrappers (mirrors horizontally in RTL).
 */
export function useImageReveal(
  scopeRef: RefObject<HTMLElement | null>,
  selector = '[data-image-reveal]',
  isRtl = false
) {
  useGSAP(
    () => {
      registerMotionPlugins();
      const mm = gsap.matchMedia();
      mm.add(REDUCED_OFF_QUERY, () => {
        const targets = scopeRef.current?.querySelectorAll(selector);
        if (!targets || targets.length === 0) return;
        const hiddenClip = isRtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
        targets.forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: hiddenClip, scale: 1.04 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: MOTION_DURATIONS.hero,
              ease: MOTION_EASES.expo,
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
              clearProps: 'clipPath',
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [selector, isRtl] }
  );
}

/**
 * Animates a numeric text node from 0 to target value on scroll.
 * DOM text starts with the real formatted target for SSR & reduced-motion accessibility.
 */
export function useCountUp(
  ref: RefObject<HTMLElement | null>,
  target: number,
  options?: { decimals?: number; prefix?: string; suffix?: string }
) {
  useGSAP(
    () => {
      registerMotionPlugins();
      const el = ref.current;
      if (!el) return;
      const decimals = options?.decimals ?? 0;
      const prefix = options?.prefix ?? '';
      const suffix = options?.suffix ?? '';

      const mm = gsap.matchMedia();
      mm.add(REDUCED_OFF_QUERY, () => {
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: MOTION_DURATIONS.slow,
          ease: MOTION_EASES.out,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0 ? state.val.toFixed(decimals) : Math.round(state.val).toString();
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
          onComplete: () => {
            const formatted = decimals > 0 ? target.toFixed(decimals) : String(target);
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [target, options?.decimals, options?.prefix, options?.suffix] }
  );
}

/**
 * Draws hairline dividers from inline-start to inline-end using scaleX.
 */
export function useHairlineDraw(
  scopeRef: RefObject<HTMLElement | null>,
  selector = '[data-hairline]',
  isRtl = false
) {
  useGSAP(
    () => {
      registerMotionPlugins();
      const mm = gsap.matchMedia();
      mm.add(REDUCED_OFF_QUERY, () => {
        const targets = scopeRef.current?.querySelectorAll(selector);
        if (!targets || targets.length === 0) return;
        const origin = isRtl ? 'right center' : 'left center';
        targets.forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: origin },
            {
              scaleX: 1,
              duration: MOTION_DURATIONS.slow,
              ease: MOTION_EASES.expo,
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [selector, isRtl] }
  );
}

/**
 * Desktop-only (>=1024px, reduced-motion off) pinned scroll sequence.
 * Automatically stays unpinned and static on mobile/tablet or reduced-motion.
 */
export function usePinnedSequence(
  containerRef: RefObject<HTMLElement | null>,
  options: {
    endDistance?: string;
    isRtl?: boolean;
    onBuild?: (ctx: {
      timeline: gsap.core.Timeline;
      dirSign: 1 | -1;
      container: HTMLElement;
    }) => void;
    deps?: unknown[];
  }
) {
  useGSAP(
    () => {
      registerMotionPlugins();
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION_QUERY, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: options.endDistance ?? '+=90%',
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        options.onBuild?.({
          timeline: tl,
          dirSign: getDirectionalSign(Boolean(options.isRtl)),
          container,
        });
      });
      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [options.endDistance, options.isRtl, ...(options.deps ?? [])],
    }
  );
}
