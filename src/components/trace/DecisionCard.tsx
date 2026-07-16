import { forwardRef } from 'react';
import { StatusIcon } from '@/components/ui/StatusIcon';
import { OUTCOME_BORDER_CLASS, OUTCOME_COLOR_CLASS } from '@/lib/outcomeStyles';
import { evidenceConfidence } from '@/lib/scenarios';
import type { Scenario } from '@/lib/types';

interface DecisionCardProps {
  scenario: Scenario;
  isActive: boolean;
  onSelect: () => void;
}

/**
 * Deliberately no celebratory motion anywhere in this component — no
 * checkmark bounce, no confetti, no scale-up on resolve. A correct
 * automated decision about someone's loan or claim shouldn't announce
 * itself; the only state change on interaction is a quiet border/ring
 * emphasis showing which case is active, handled by a plain CSS
 * transition, not a spring.
 */
export const DecisionCard = forwardRef<HTMLButtonElement, DecisionCardProps>(
  ({ scenario, isActive, onSelect }, ref) => {
    const confidence = Math.round(evidenceConfidence(scenario) * 100);

    return (
      <button
        ref={ref}
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        className={`flex flex-col gap-3 rounded border bg-ink-raised px-5 py-5 text-left transition-[border-color,box-shadow] duration-200 sm:px-6 sm:py-6 ${
          isActive ? `${OUTCOME_BORDER_CLASS[scenario.outcome]} ring-1 ring-evidence/40` : 'border-line'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-dim">
            Case {scenario.docRef}
          </span>
          {isActive && (
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-evidence">
              Active
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <StatusIcon outcome={scenario.outcome} size={15} />
          <span
            className={`font-mono text-[11px] uppercase tracking-wide ${OUTCOME_COLOR_CLASS[scenario.outcome]}`}
          >
            {scenario.statusLabel}
          </span>
        </div>

        <p className="font-display text-[17px] font-semibold leading-snug text-text">
          {scenario.routeLabel}
        </p>

        <p className="font-mono text-[11.5px] leading-relaxed text-text-dim">{scenario.reasonLine}</p>

        <div className="mt-1 flex items-center justify-between border-t border-line pt-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-text-dim">
            Evidence Confidence
          </span>
          <span className="font-mono text-[12px] text-text">{confidence}%</span>
        </div>
      </button>
    );
  }
);

DecisionCard.displayName = 'DecisionCard';
