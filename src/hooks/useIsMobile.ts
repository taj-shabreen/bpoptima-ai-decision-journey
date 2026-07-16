import { useEffect, useState } from 'react';

const MOBILE_QUERY = '(max-width: 767px)';

/**
 * The only thing in this codebase that needs to know "mobile" in JS rather
 * than a Tailwind breakpoint class: GSAP's scrub granularity. Mobile scroll
 * physics (momentum, address-bar collapse) make a finely-lagged scrub
 * (0.6s) read as stuttery rather than smooth, so scroll-scrubbed sections
 * fall back to `scrub: true` (snap directly to scroll position) below this
 * width. Everything else responsive on this site is handled by Tailwind's
 * responsive classes directly in JSX — this hook exists only because that
 * one GSAP config value can't be expressed as a class.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const listener = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return isMobile;
}
