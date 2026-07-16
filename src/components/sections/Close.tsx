import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { fadeUp } from '@/lib/motionVariants';

const WORDS = ['Evidence.', 'Rules.', 'Audit.'];

/**
 * The original storyboard's aspirational version of this section has the
 * three section-label words (EVIDENCE / RULES / AUDIT) physically fly from
 * their positions in Sections 2–6 into this footer via a shared layoutId
 * transition. That trick works cleanly when an element unmounts in one
 * place and mounts in another — it's not really what happens here, since
 * every section's label stays mounted the whole time at its own scroll
 * position. Forcing layoutId to do a scroll-linked "fly across the page"
 * effect would need a hand-rolled FLIP technique layered on top of GSAP,
 * disproportionate engineering for a closing flourish. What's implemented
 * instead: the same three words, reintroduced plainly, letting the
 * repetition itself (not a physics trick) carry the "this was always just
 * these three ideas" close.
 */
export function Close() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center gap-10 px-6 py-24 text-center sm:px-8"
      aria-label="Closing"
    >
      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp()}
        className="flex items-center gap-4 font-display text-2xl font-medium text-text sm:text-3xl"
      >
        <h2 className="sr-only">Closing summary</h2>
        {WORDS.map((word, i) => (
          <span key={word} className="flex items-center gap-4">
            {word}
            {i < WORDS.length - 1 && <span className="text-evidence">·</span>}
          </span>
        ))}
      </motion.div>

      <motion.p
        initial={reducedMotion ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp(0.1)}
        className="max-w-md font-body text-[15px] text-text-dim"
      >
        Every decision — deterministic, explainable, auditable, on models your team owns.
      </motion.p>

      <motion.a
        href="mailto:hello@bpoptima.com"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp(0.2)}
        className="rounded border border-evidence px-6 py-3 font-mono text-[12px] uppercase tracking-[0.08em] text-evidence transition-colors duration-200 hover:bg-evidence hover:text-ink"
      >
        Talk to us about your rules
      </motion.a>
      {/* hello@bpoptima.com is a placeholder contact address — swap for the
          real inbox before this ships. Flagging explicitly rather than
          letting a plausible-looking address pass as real. */}
    </section>
  );
}
