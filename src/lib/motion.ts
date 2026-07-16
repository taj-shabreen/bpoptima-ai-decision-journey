/**
 * Every duration, delay, and easing curve used anywhere on the site comes
 * from this file. Nothing in a component should contain a literal like
 * `duration: 0.4` — import it from here instead.
 *
 * Why this matters more than usual: the storyboard's core discipline is
 * "one signature move per section, quiet everywhere else." That's easy to
 * state and easy to erode one component at a time. Centralizing the actual
 * numbers makes the discipline visible — if two sections start converging
 * on the same timing by accident, it shows up here as duplication, which is
 * the point where you'd notice and reconsider.
 */

/** Snappy ease-out, deliberately no overshoot/bounce — bounce reads as
 *  playful, which is the wrong register for a risk/audit product. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Evidence + Extraction reveal cadence — fields appear 90ms apart. */
export const STAGGER_FIELD = 0.09;

/** Rules section condition-by-condition resolution — deliberately slower
 *  than STAGGER_FIELD. This is the one section where the visitor needs to
 *  read, not just watch, so the pacing itself signals "slow down here." */
export const STAGGER_RULE = 0.4;

/** Decision status resolving from neutral to its final color. Short and
 *  quiet on purpose — a correct decision about someone's loan or claim
 *  shouldn't announce itself with a celebratory animation. */
export const DURATION_CROSSFADE = 0.16;

/** Generic entrance for cards/panels sliding into view. */
export const DURATION_ENTRANCE = 0.5;

/** Hero headline word-by-word stagger, after the mini-trace resolves. */
export const HERO_WORD_STAGGER = 0.06;

/** Hero's citation "typing" reveal, expressed as seconds per character —
 *  used to compute a clip-path reveal duration, not to mutate text nodes
 *  (see Hero.tsx for why). */
export const HERO_TYPE_MS_PER_CHAR = 0.04;

/** Timing offsets for Hero's scripted one-time sequence (in ms), kept as a
 *  named map rather than inline setTimeout numbers so the whole sequence
 *  can be read and adjusted in one place. */
export const HERO_SEQUENCE_MS = {
  cardIn: 0,
  evidenceIn: 300,
  figureHighlight: 900,
  statusReveal: 1400,
  citationStart: 1600,
} as const;
