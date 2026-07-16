import { useCallback, useRef } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { DecisionCard } from '@/components/trace/DecisionCard';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useTraceStore } from '@/store/traceStore';
import { scenarioList } from '@/lib/scenarios';
import { createDecisionTimeline } from '@/lib/gsapTimelines';

/**
 * Both cases are shown resolved, side by side, deliberately — one
 * auto-approves, one escalates to a human. Showing only the success case
 * (as most fintech marketing does) would misrepresent how often GroundSet
 * actually asks for a human; showing both, with equal visual weight and
 * equal lack of fanfare, is what makes "outcomes are rule-driven, not
 * tuned to look either safe or efficient" legible at a glance.
 *
 * Selecting a card doesn't just change state locally — it calls the same
 * traceStore.setScenario Hero's mini-trace already uses, which Evidence,
 * Extraction, and Rules above are all already subscribed to. Scrolling
 * back up after switching here shows those sections re-render with the
 * newly selected case's real data, with no separate "replay" mechanism
 * needed beyond the store all four sections already share.
 */
export function Decision() {
  const activeScenario = useTraceStore((s) => s.activeScenario);
  const setScenario = useTraceStore((s) => s.setScenario);
  const appendAudit = useTraceStore((s) => s.appendAudit);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const registerCardRef = useCallback((key: string, el: HTMLButtonElement | null) => {
    cardRefs.current[key] = el;
  }, []);

  const sectionRef = useScrollTimeline<HTMLElement>(
    ({ trigger }) =>
      createDecisionTimeline({
        trigger,
        cardEls: Object.values(cardRefs.current).filter(Boolean) as HTMLElement[],
        isMobile,
      }),
    { reducedMotion, deps: [isMobile] }
  );

  function handleSelect(key: (typeof scenarioList)[number]['key']) {
    setScenario(key);
    appendAudit({ tag: 'SCENARIO_SEEDED', detail: `case="${key}" origin=decision_card_click` });
  }

  return (
    <section
      id="decision"
      ref={sectionRef}
      className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-6 px-6 py-24 sm:px-8"
      aria-label="Decision — routed, with a reason"
    >
      <div>
        <SectionLabel index="04">Routed, With a Reason</SectionLabel>
        <p className="mt-2 max-w-md font-body text-[15px] text-text-dim">
          Two real cases, two different outcomes — both decided by the same kind of rule.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {scenarioList.map((scenario) => (
          <DecisionCard
            key={scenario.key}
            ref={(el) => registerCardRef(scenario.key, el)}
            scenario={scenario}
            isActive={activeScenario === scenario.key}
            onSelect={() => handleSelect(scenario.key)}
          />
        ))}
      </div>
    </section>
  );
}
