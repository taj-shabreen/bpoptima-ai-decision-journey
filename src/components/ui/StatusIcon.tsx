import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import type { DecisionOutcome } from '@/lib/types';
import { OUTCOME_COLOR_CLASS } from '@/lib/outcomeStyles';

interface StatusIconProps {
  outcome: DecisionOutcome;
  size?: number;
  className?: string;
}

const ICONS: Record<DecisionOutcome, typeof CheckCircle2> = {
  ok: CheckCircle2,
  review: Clock,
  reject: XCircle,
};

/**
 * Color alone never carries meaning on this site (a colorblind CRO is still
 * a CRO) — every status pill pairs its color with a distinct icon shape.
 * This component is the one place that pairing is defined, so "review" is
 * guaranteed to always mean amber + clock, everywhere it appears.
 */
export function StatusIcon({ outcome, size = 16, className = '' }: StatusIconProps) {
  const Icon = ICONS[outcome];
  return (
    <Icon
      size={size}
      strokeWidth={2}
      aria-hidden="true"
      className={`${OUTCOME_COLOR_CLASS[outcome]} ${className}`}
    />
  );
}
