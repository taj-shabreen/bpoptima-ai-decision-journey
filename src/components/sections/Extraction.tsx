import { useCallback, useRef } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ExtractionPanel } from '@/components/trace/ExtractionPanel';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useTraceStore } from '@/store/traceStore';
import { scenarios } from '@/lib/scenarios';
import { createExtractionTimeline } from '@/lib/gsapTimelines';

export function Extraction() {
  const activeScenario = useTraceStore((s) => s.activeScenario);
  const scenario = scenarios[activeScenario];
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const panelRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const registerRowRef = useCallback((key: string, el: HTMLButtonElement | null) => {
    rowRefs.current[key] = el;
  }, []);

  const sectionRef = useScrollTimeline<HTMLElement>(
    ({ trigger }) =>
      createExtractionTimeline({
        trigger,
        panelEl: panelRef.current,
        rowEls: Object.values(rowRefs.current).filter(Boolean) as HTMLElement[],
        isMobile,
      }),
    { reducedMotion, deps: [scenario.key, isMobile] }
  );

  return (
    <section
      id="extraction"
      ref={sectionRef}
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-24 sm:px-8"
      aria-label="Structured extraction — typed fields, not free text"
    >
      <div>
        <SectionLabel index="02">Structured Extraction</SectionLabel>
        <p className="mt-2 max-w-md font-body text-[15px] text-text-dim">
          Typed fields, not free text. Hover any value in Evidence above, or any row below —
          they highlight each other.
        </p>
      </div>

      <ExtractionPanel
        ref={panelRef}
        fields={scenario.extractedFields}
        schemaName={`${scenario.key}_application.v3`}
        registerRowRef={registerRowRef}
      />
    </section>
  );
}
