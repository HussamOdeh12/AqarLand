'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function registerMotionPlugins(): void {
  if (typeof window === 'undefined' || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export const MOTION_DURATIONS = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  hero: 1.2,
} as const;

export const MOTION_EASES = {
  out: 'power3.out',
  expo: 'expo.out',
} as const;

export const MOTION_STAGGER = 0.06;

export const DESKTOP_MOTION_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
export const REDUCED_OFF_QUERY = '(prefers-reduced-motion: no-preference)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getDirectionalSign(isRtl: boolean): 1 | -1 {
  return isRtl ? -1 : 1;
}

export { gsap, ScrollTrigger };
