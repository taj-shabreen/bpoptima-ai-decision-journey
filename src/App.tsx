import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { Hero } from '@/components/sections/Hero';
import { EASE_OUT } from '@/lib/motion';

/**
 * Every section from Evidence onward is lazy-loaded: each is below the
 * fold, and Evidence/Extraction/Rules/Decision are also GSAP/ScrollTrigger
 * consumers, so splitting them keeps that library out of the bundle Hero
 * needs for first paint. Close doesn't use GSAP at all, but is lazy-loaded
 * anyway for the same "below the fold, not needed for first paint" reason
 * — consistency here isn't just aesthetic, it means every section follows
 * the same rule for the same reason, rather than some being lazy for one
 * reason and others for a different one.
 *
 * Each Suspense fallback reserves roughly its section's real height so
 * resolving the lazy import doesn't shift the page under a scrolling visitor.
 */
const Evidence = lazy(() =>
  import('@/components/sections/Evidence').then((m) => ({ default: m.Evidence }))
);
const Extraction = lazy(() =>
  import('@/components/sections/Extraction').then((m) => ({ default: m.Extraction }))
);
const Rules = lazy(() => import('@/components/sections/Rules').then((m) => ({ default: m.Rules })));
const Decision = lazy(() =>
  import('@/components/sections/Decision').then((m) => ({ default: m.Decision }))
);
const AuditTrail = lazy(() =>
  import('@/components/sections/AuditTrail').then((m) => ({ default: m.AuditTrail }))
);
const Close = lazy(() => import('@/components/sections/Close').then((m) => ({ default: m.Close })));

const SCREEN_FALLBACK = <div className="min-h-screen" aria-hidden="true" />;

/**
 * MotionConfig sets one default transition (duration + easing) for every
 * Framer Motion element on the page, so individual components stop
 * repeating `transition={{ duration: 0.4, ease: EASE_OUT }}` for anything
 * that doesn't need a bespoke value. `reducedMotion="user"` is a second,
 * independent safety net on top of this codebase's explicit
 * useReducedMotion() checks: those checks remain authoritative because
 * they also control non-Framer behavior (GSAP scrub, raw clip-path inline
 * styles, setTimeout scheduling) that MotionConfig has no reach into.
 */
export function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.4, ease: EASE_OUT }}>
      <main className="bg-ink">
        <Hero />
        <Suspense fallback={SCREEN_FALLBACK}>
          <Evidence />
        </Suspense>
        <Suspense fallback={SCREEN_FALLBACK}>
          <Extraction />
        </Suspense>
        <Suspense fallback={SCREEN_FALLBACK}>
          <Rules />
        </Suspense>
        <Suspense fallback={SCREEN_FALLBACK}>
          <Decision />
        </Suspense>
        <Suspense fallback={SCREEN_FALLBACK}>
          <AuditTrail />
        </Suspense>
        <Suspense fallback={<div className="min-h-[80vh]" aria-hidden="true" />}>
          <Close />
        </Suspense>
      </main>
    </MotionConfig>
  );
}
