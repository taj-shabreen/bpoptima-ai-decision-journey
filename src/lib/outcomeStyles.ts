import type { DecisionOutcome } from './types';

/**
 * The one place `ok/review/reject` maps to a Tailwind color class. Used by
 * StatusIcon (icon color) and Hero (status label text) so both agree by
 * construction. Originally lived inside StatusIcon.tsx; moved here after
 * `npm run lint` flagged that file for exporting both a component and a
 * constant, which breaks React Fast Refresh's assumption that a component
 * file only exports components.
 */
export const OUTCOME_COLOR_CLASS: Record<DecisionOutcome, string> = {
  ok: 'text-ok',
  review: 'text-review',
  reject: 'text-reject',
};

/** Border counterpart to OUTCOME_COLOR_CLASS — used by Decision's cards,
 *  which need an outcome-tinted border, not just text. Kept alongside its
 *  text counterpart rather than computed ad hoc so the two can never
 *  disagree on which color a given outcome means. */
export const OUTCOME_BORDER_CLASS: Record<DecisionOutcome, string> = {
  ok: 'border-ok',
  review: 'border-review',
  reject: 'border-reject',
};
