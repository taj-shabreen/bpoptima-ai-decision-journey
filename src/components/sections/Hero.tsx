import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { MonoTag } from '@/components/ui/MonoTag';
import { StatusIcon } from '@/components/ui/StatusIcon';
import { OUTCOME_COLOR_CLASS } from '@/lib/outcomeStyles';
import { useTraceStore } from '@/store/traceStore';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { scenarios } from '@/lib/scenarios';
import { fadeUp, fadeIn } from '@/lib/motionVariants';
import {
  EASE_OUT,
  DURATION_CROSSFADE,
  HERO_WORD_STAGGER,
  HERO_TYPE_MS_PER_CHAR,
  HERO_SEQUENCE_MS,
} from '@/lib/motion';

/**
 * Storyboard Section 1 — Hero.
 *
 * Deliberately no GSAP here. GSAP/ScrollTrigger is reserved for Sections
 * 2–6, whose animation is *scroll-scrubbed* (tied to how far the visitor
 * has scrolled). Hero's sequence is a one-time, on-load script that plays
 * once regardless of scroll — that's a state machine driven by timeouts,
 * which is what Framer Motion's `animate` prop is already good at. Reaching
 * for GSAP here would mean using it for something Framer already does more
 * simply, which is the wrong reason to add a dependency to a code path.
 *
 * Entrance fades (eyebrow, headline words, subhead, scroll cue) go through
 * lib/motionVariants' fadeUp/fadeIn — see that file for why. The status
 * crossfade and citation clip-path reveal stay bespoke inline: they're not
 * "an element appearing", they carry specific meaning (a quiet, unhurried
 * resolution; a typing-paced reveal) that a shared generic fade would flatten.
 */

type TracePhase = 'idle' | 'evidence' | 'figure' | 'status' | 'resolved';

const HEADLINE = 'Judgment is the thing you record.';
const SUBHEAD =
  'Every credit approval, claims review, and compliance check — read, ruled on, and logged, on your rules.';

export function Hero() {
  // Hero always previews the loan case. It's the more visually legible of
  // the two (a dollar figure reads faster than a policy variance), and
  // fixing it here — rather than randomizing or cycling — keeps the
  // sequence's timing (and this component's tests, later) deterministic.
  const scenario = scenarios.loan;

  const setScenario = useTraceStore((s) => s.setScenario);
  const appendAudit = useTraceStore((s) => s.appendAudit);
  const reducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<TracePhase>(reducedMotion ? 'resolved' : 'idle');

  useEffect(() => {
    // If the visitor has reduced motion on, phase is already 'resolved'
    // from initial state above — no timers to schedule or clean up.
    if (reducedMotion) return;

    const timers = [
      setTimeout(() => setPhase('evidence'), HERO_SEQUENCE_MS.evidenceIn),
      setTimeout(() => setPhase('figure'), HERO_SEQUENCE_MS.figureHighlight),
      setTimeout(() => setPhase('status'), HERO_SEQUENCE_MS.statusReveal),
      setTimeout(() => setPhase('resolved'), HERO_SEQUENCE_MS.citationStart),
    ];
    // Cleared on unmount so a fast navigation-away doesn't call setState on
    // an unmounted component — cheap to get right, easy to forget.
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const headlineWords = useMemo(() => HEADLINE.split(' '), []);
  const showHeadline = phase === 'resolved';
  const showStatus = phase === 'status' || phase === 'resolved';
  const showFigureHighlight = phase === 'figure' || phase === 'status' || phase === 'resolved';
  const headlineDone = showHeadline || reducedMotion;

  // seconds-per-char × citation length = a duration, not a hardcoded number —
  // so a longer citation on a future scenario paces itself correctly instead
  // of clipping or dragging.
  const citationDuration = scenario.heroCitation.length * HERO_TYPE_MS_PER_CHAR;

  function handleTraceClick() {
    setScenario(scenario.key);
    appendAudit({
      tag: 'SCENARIO_SEEDED',
      detail: `case="${scenario.key}" origin=hero_trace_click`,
    });
    // The Evidence section (#evidence) doesn't exist in this build yet —
    // optional chaining means this is a correct no-op today and a correct
    // scroll-to the moment Section 2 lands, with no code change needed here.
    document.getElementById('evidence')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-24 text-center"
      aria-label="GroundSet decision trace, previewed live"
    >
      <motion.div initial={reducedMotion ? false : 'hidden'} animate="shown" variants={fadeUp()}>
        <MonoTag tone="evidence">Evidence → Rules → Audit</MonoTag>
      </motion.div>

      {/* The mini decision trace. A single semantic <button>, not a div
          with a click handler bolted on — it's a real interactive control
          (keyboard-focusable, Enter/Space activate it natively) and its
          accessible name is the one explicit aria-label below, not the
          animated content inside it (see the aria-hidden wrapper). */}
      <button
        type="button"
        onClick={handleTraceClick}
        aria-label={`Preview case ${scenario.docRef}: ${scenario.routeLabel}. Activate to jump to the full evidence walkthrough.`}
        className="group w-full max-w-md rounded border border-line bg-ink-raised px-6 py-5 text-left transition-colors duration-200 hover:border-evidence focus-visible:border-evidence"
      >
        <div aria-hidden="true">
          <AnimatePresence>
            {phase !== 'idle' && (
              <motion.p
                initial={reducedMotion ? false : 'hidden'}
                animate="shown"
                variants={fadeIn()}
                className="font-mono text-[12px] text-text-dim"
              >
                {scenario.docTitle}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="mt-3 font-mono text-lg text-text">
            <span className="text-text-dim">{scenario.heroField.label}: </span>
            <span
              className={`bg-gradient-to-r from-evidence to-evidence bg-no-repeat bg-bottom transition-[background-size] duration-300 ${
                showFigureHighlight ? 'bg-[length:100%_2px]' : 'bg-[length:0%_2px]'
              }`}
            >
              {scenario.heroField.value}
            </span>
          </p>

          <div className="mt-4 min-h-[20px] border-t border-line pt-4">
            <AnimatePresence>
              {showStatus && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: DURATION_CROSSFADE, ease: EASE_OUT }}
                  className="flex items-center gap-2"
                >
                  <StatusIcon outcome={scenario.outcome} size={14} />
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wide ${
                      OUTCOME_COLOR_CLASS[scenario.outcome]
                    }`}
                  >
                    {scenario.statusLabel}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {showStatus && (
            <p className="mt-2 overflow-hidden whitespace-nowrap font-mono text-[11px] text-text-dim">
              <motion.span
                // A literal typewriter would mutate the substring on every
                // tick — bad for layout stability and worse for assistive
                // tech, which would either read nothing (text changing too
                // fast to announce) or read a jumble of partial fragments.
                // The full, final string is in the DOM from the moment this
                // renders; only its *visual* reveal is animated via
                // clip-path, so a screen reader gets the correct complete
                // sentence immediately, and a sighted visitor still sees it
                // "type in" at a steady, readable pace.
                initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: reducedMotion ? 0 : citationDuration, ease: 'linear' }}
                className="inline-block"
              >
                {scenario.heroCitation}
              </motion.span>
            </p>
          )}

          <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.1em] text-text-dim opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            Walk through this decision ↓
          </span>
        </div>
      </button>

      <div className="max-w-2xl">
        <h1 className="font-display text-[clamp(28px,4vw,40px)] font-medium leading-tight text-text">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word + i}
              initial={reducedMotion ? false : 'hidden'}
              animate={headlineDone ? 'shown' : 'hidden'}
              variants={fadeUp(reducedMotion ? 0 : i * HERO_WORD_STAGGER)}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={reducedMotion ? false : 'hidden'}
          animate={headlineDone ? 'shown' : 'hidden'}
          variants={fadeIn(reducedMotion ? 0 : headlineWords.length * HERO_WORD_STAGGER + 0.1)}
          className="mx-auto mt-4 max-w-md font-body text-[15px] text-text-dim"
        >
          {SUBHEAD}
        </motion.p>
      </div>

      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        animate={headlineDone ? 'shown' : 'hidden'}
        variants={fadeIn(reducedMotion ? 0 : headlineWords.length * HERO_WORD_STAGGER + 0.3)}
        className="absolute bottom-8"
        aria-hidden="true"
      >
        <ArrowDown size={16} className="text-text-dim" />
      </motion.div>
    </section>
  );
}
