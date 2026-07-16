import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type TimelineFactory = (ctx: { trigger: HTMLElement }) => gsap.core.Timeline | void;

interface UseScrollTimelineOptions {
  /** When true, no ScrollTrigger is created at all — the section should
   *  instead render its fully-resolved end state directly (each section
   *  handles that itself; this hook just declines to animate). */
  reducedMotion: boolean;
  /** Re-run (and properly tear down/rebuild) the timeline when these change —
   *  e.g. when the active scenario changes and the section's content differs. */
  deps?: React.DependencyList;
}

/**
 * Wraps GSAP's ScrollTrigger lifecycle so individual sections don't each
 * reimplement "create a timeline, remember to kill it on unmount, and don't
 * leak a ScrollTrigger instance every time the deps array changes."
 *
 * Uses `gsap.context()` rather than manually tracking the timeline/trigger:
 * every tween and ScrollTrigger created inside the factory is scoped to
 * this context automatically, so a single `ctx.revert()` on cleanup tears
 * all of it down correctly — including the case where a section's factory
 * creates more than one ScrollTrigger internally.
 */
export function useScrollTimeline<T extends HTMLElement>(
  factory: TimelineFactory,
  { reducedMotion, deps = [] }: UseScrollTimelineOptions
) {
  const triggerRef = useRef<T | null>(null);

  useEffect(() => {
    if (reducedMotion || !triggerRef.current) return undefined;

    const ctx = gsap.context(() => {
      factory({ trigger: triggerRef.current! });
    }, triggerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, ...deps]);

  return triggerRef;
}
