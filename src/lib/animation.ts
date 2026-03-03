/**
 * animation.ts
 * Dynamic GSAP loader — never imported at the module level so it stays
 * browser-only and never breaks a Next.js server build.
 */

export type GSAPInstance = typeof import('gsap').gsap;

let _gsap: GSAPInstance | null = null;

export async function loadGSAP(): Promise<GSAPInstance> {
  if (_gsap) return _gsap;

  const mod = await import('gsap');
  // Handle both CJS default export and named export shapes
  const gsap = (mod as any).gsap ?? (mod as any).default ?? mod;

  // Register ScrollTrigger if available
  try {
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);
  } catch {
    // ScrollTrigger not available — skip
  }

  _gsap = gsap as GSAPInstance;
  return _gsap!;
}

/** Reads user's motion preference */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
