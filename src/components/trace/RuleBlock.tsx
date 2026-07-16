import { forwardRef } from 'react';
import { StatusIcon } from '@/components/ui/StatusIcon';
import { OUTCOME_COLOR_CLASS } from '@/lib/outcomeStyles';
import type { RuleLine, RuleCondition, DecisionOutcome } from '@/lib/types';

const FRAGMENT_COLOR: Record<RuleLine['kind'], string> = {
  keyword: 'text-[#8FB8D6]',
  ruleId: 'text-evidence',
  plain: 'text-text-dim',
  condition: 'text-text',
  result: '', // resolved per-scenario via OUTCOME_COLOR_CLASS — see render below
};

interface RuleBlockProps {
  ruleLines: RuleLine[][];
  conditions: RuleCondition[];
  outcome: DecisionOutcome;
  reducedMotion: boolean;
  /** Registers each condition-bearing line's icon element, in the same
   *  order as `conditions`, so Rules.tsx's GSAP timeline can reveal them
   *  in sequence at STAGGER_RULE's deliberately slower cadence. */
  registerConditionIconRef: (index: number, el: HTMLSpanElement | null) => void;
}

/**
 * "The model reads. It never decides" has to be visually obvious here, not
 * just stated: every condition is real if/then pseudocode a non-engineer
 * can follow, and the pass/fail icon next to each one is a direct
 * true/false evaluation of a specific number against a specific threshold
 * — not a confidence bar, not a heatmap, nothing that looks like a model's
 * judgment call rendered as a visual.
 */
export const RuleBlock = forwardRef<HTMLDivElement, RuleBlockProps>(function RuleBlock(
  { ruleLines, conditions, outcome, reducedMotion, registerConditionIconRef },
  ref
) {
  let conditionIndex = -1;

  return (
    <div ref={ref} className="rounded border border-line bg-ink px-5 py-5 font-mono text-[12.5px] leading-[1.9] sm:px-6 sm:py-6">
      {ruleLines.map((line, lineIdx) => {
        const conditionFragment = line.find((f) => f.kind === 'condition');
        const matchedCondition = conditionFragment
          ? conditions.find((c) => c.text === conditionFragment.text)
          : undefined;
        const thisConditionIndex = matchedCondition ? ++conditionIndex : null;

        return (
          <div key={lineIdx} className="flex items-center gap-2">
            <span>
              {line.map((fragment, fragIdx) => (
                <span
                  key={fragIdx}
                  className={
                    fragment.kind === 'result'
                      ? OUTCOME_COLOR_CLASS[outcome]
                      : FRAGMENT_COLOR[fragment.kind]
                  }
                >
                  {fragment.text}
                </span>
              ))}
            </span>
            {matchedCondition && thisConditionIndex !== null && (
              <span
                ref={(el) => registerConditionIconRef(thisConditionIndex, el)}
                style={{ opacity: reducedMotion ? 1 : 0 }}
                className="inline-flex items-center gap-1"
              >
                <StatusIcon
                  outcome={matchedCondition.passed ? 'ok' : 'reject'}
                  size={13}
                  className="shrink-0"
                />
                <span className="sr-only">
                  {matchedCondition.passed ? 'condition met' : 'condition not met'}
                </span>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
});

RuleBlock.displayName = 'RuleBlock';
