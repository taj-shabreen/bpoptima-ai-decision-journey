import { useCallback, useRef } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { DocumentCard } from '@/components/trace/DocumentCard';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useTraceStore } from '@/store/traceStore';
import { scenarios } from '@/lib/scenarios';
import { createEvidenceTimeline } from '@/lib/gsapTimelines';

/**
 * Storyboard Section 2 — Evidence.
 *
 * This is the first scroll-scrubbed section on the page — its reveal is
 * tied to scroll position (via useScrollTimeline/createEvidenceTimeline),
 * not to a mount timer the way Hero's was. That split is deliberate: Hero
 * plays once on load regardless of scroll; every section from here on
 * plays in lockstep with how far the visitor has actually scrolled, so
 * scrolling slowly reads the sweep slowly and scrolling back up reverses it.
 */
export function Evidence() {
  const activeScenario = useTraceStore((s) => s.activeScenario);
  const scenario = scenarios[activeScenario];
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const docRef = useRef<HTMLDivElement | null>(null);
  const underlineRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const registerUnderlineRef = useCallback((key: string, el: HTMLSpanElement | null) => {
    underlineRefs.current[key] = el;
  }, []);

  const sectionRef = useScrollTimeline<HTMLElement>(
    ({ trigger }) =>
      createEvidenceTimeline({
        trigger,
        docEl: docRef.current,
        underlineEls: Object.values(underlineRefs.current).filter(Boolean) as HTMLElement[],
        isMobile,
      }),
    {
      reducedMotion,
      // Rebuilding when scenario.key or isMobile changes matters going
      // forward (once Decision, Section 5, lets a visitor switch cases, or
      // a visitor resizes across the mobile breakpoint) — refs are stable
      // DOM nodes across a scenario swap since the field count is the
      // same. One known simplification: switching scenarios *after* the
      // sweep has already played won't re-hide and re-reveal the new
      // case's fields (GSAP has already set them visible) — acceptable for
      // now since Decision's switch doesn't exist yet either; worth
      // revisiting once it does.
      deps: [scenario.key, isMobile],
    }
  );

  return (
    <section
      id="evidence"
      ref={sectionRef}
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-24 sm:px-8"
      aria-label="Evidence — the source document GroundSet reads"
    >
      <div>
        <SectionLabel index="01">Evidence</SectionLabel>
        <p className="mt-2 max-w-md font-body text-[15px] text-text-dim">
          Documents, images, video — read, not guessed.
        </p>
      </div>

      <DocumentCard
        ref={docRef}
        title={scenario.docTitle}
        fields={scenario.evidenceFields}
        registerUnderlineRef={registerUnderlineRef}
      />
    </section>
  );
}
