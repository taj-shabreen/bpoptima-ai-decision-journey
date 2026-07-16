import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RuleBlock } from '@/components/trace/RuleBlock';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useTraceStore } from '@/store/traceStore';
import { scenarios } from '@/lib/scenarios';
import { createRulesTimeline } from '@/lib/gsapTimelines';
import { fadeIn } from '@/lib/motionVariants';

/**
 * "View rule history" is a real interaction (toggling a visible detail),
 * not a scroll-position concern, so it's Framer Motion state, not GSAP —
 * same division of labor as everywhere else on the page: GSAP owns what's
 * tied to scroll, Framer owns what's tied to a click.
 */
export function Rules() {
  const activeScenario = useTraceStore((s) => s.activeScenario);
  const scenario = scenarios[activeScenario];
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [historyOpen, setHistoryOpen] = useState(false);

  const blockRef = useRef<HTMLDivElement | null>(null);
  const conditionIconRefs = useRef<Record<number, HTMLSpanElement | null>>({});

  const registerConditionIconRef = useCallback((index: number, el: HTMLSpanElement | null) => {
    conditionIconRefs.current[index] = el;
  }, []);

  const sectionRef = useScrollTimeline<HTMLElement>(
    ({ trigger }) =>
      createRulesTimeline({
        trigger,
        blockEl: blockRef.current,
        conditionIconEls: Object.values(conditionIconRefs.current).filter(
          Boolean
        ) as HTMLElement[],
        isMobile,
      }),
    { reducedMotion, deps: [scenario.key, isMobile] }
  );

  return (
    <section
      id="rules"
      ref={sectionRef}
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-24 sm:px-8"
      aria-label="Client-owned rules — the model reads, it never decides"
    >
      <div>
        <SectionLabel index="03">Your Rules, Executed</SectionLabel>
        <p className="mt-2 max-w-md font-body text-[15px] text-text-dim">
          The model reads. It never decides.
        </p>
      </div>

      <RuleBlock
        ref={blockRef}
        ruleLines={scenario.ruleLines}
        conditions={scenario.conditions}
        outcome={scenario.outcome}
        reducedMotion={reducedMotion}
        registerConditionIconRef={registerConditionIconRef}
      />

      <div>
        <button
          type="button"
          onClick={() => setHistoryOpen((open) => !open)}
          aria-expanded={historyOpen}
          aria-controls="rule-history-detail"
          className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-text-dim transition-colors hover:text-evidence"
        >
          <motion.span
            animate={{ rotate: historyOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex"
          >
            <ChevronDown size={13} aria-hidden="true" />
          </motion.span>
          View rule history
        </button>

        <AnimatePresence initial={false}>
          {historyOpen && (
            <motion.p
              id="rule-history-detail"
              key="history"
              initial={reducedMotion ? false : 'hidden'}
              animate="shown"
              exit="hidden"
              variants={fadeIn()}
              className="mt-2 font-mono text-[11px] text-text-dim"
            >
              {scenario.ruleId} {scenario.ruleHistory}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
