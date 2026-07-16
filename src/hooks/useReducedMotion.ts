import { useEffect, useState } from 'react';

/**
 * A page whose entire pitch is "trustworthy, not flashy" should treat
 * prefers-reduced-motion as on-brief, not as an accessibility checkbox to
 * satisfy separately. Every scripted or scroll-driven animation in this
 * codebase branches on this hook rather than assuming motion is always wanted.
 */
export function useReducedMotion(): boolean {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return reduced;
}
