import { motion } from 'framer-motion';

interface ConnectorStubProps {
  active: boolean;
  reducedMotion: boolean;
  /** Evidence's fields point right (toward Extraction, conceptually below
   *  and to the right in reading order); Extraction's rows point left
   *  (back toward Evidence). Same component, mirrored via a CSS scale
   *  rather than duplicated with hardcoded reversed coordinates. */
  direction?: 'right' | 'left';
}

/**
 * The storyboard describes a connector line drawing all the way from an
 * Evidence field into Extraction's matching JSON row. Implemented literally
 * — a single SVG path spanning two sections' actual DOM positions — that
 * would mean drawing toward an element that's usually scrolled off-screen
 * by the time a visitor reaches Extraction, which reads as broken rather
 * than premium (a line pointing at nothing, or a jarring auto-scroll to
 * make the target visible).
 *
 * What actually delivers the "this maps to that" comprehension without
 * that problem: both ends share one source of truth
 * (`traceStore.activeFieldKey`). Hovering/focusing a field in Evidence OR
 * a row in Extraction sets the same key, so whichever one you're looking
 * at, its counterpart highlights too — the connection is real and
 * bidirectional, it's just expressed as synchronized state rather than a
 * physical line across the viewport. This component is each end's local,
 * self-contained visual affordance for that shared state.
 */
export function ConnectorStub({ active, reducedMotion, direction = 'right' }: ConnectorStubProps) {
  return (
    <svg
      width="40"
      height="16"
      viewBox="0 0 40 16"
      aria-hidden="true"
      className={`shrink-0 overflow-visible ${direction === 'left' ? '-scale-x-100' : ''}`}
    >
      <motion.line
        x1="0"
        y1="8"
        x2="32"
        y2="8"
        stroke="var(--color-evidence)"
        strokeWidth={1.5}
        initial={false}
        animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18, ease: 'easeOut' }}
      />
      <motion.circle
        cx={36}
        cy={8}
        r={2.5}
        fill="var(--color-evidence)"
        initial={false}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.4 }}
        transition={{
          duration: reducedMotion ? 0 : 0.15,
          delay: active && !reducedMotion ? 0.15 : 0,
        }}
      />
    </svg>
  );
}
