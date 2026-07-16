import type { Variants } from 'framer-motion';
import { EASE_OUT } from './motion';

/**
 * Hero alone had four near-identical `initial={{opacity:0, y:...}} animate=
 * {{opacity:1, y:0}} transition={{duration:0.4, ease:EASE_OUT}}` blocks
 * before this existed — copy-pasted with only the delay changing. Once
 * Sections 3–7 each need their own entrance reveals, that duplication would
 * multiply well past the point of being a readability problem. These two
 * factories cover every entrance animation on the page so far; a section
 * that needs a genuinely different motion (Rules' slower per-condition
 * resolution, Decision's cross-fade) still gets its own bespoke variant,
 * because forcing that into a shared factory would be the wrong kind of
 * deduplication — same code for animations that don't mean the same thing.
 */

export function fadeUp(delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: 8 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT, delay } },
  };
}

export function fadeIn(delay = 0): Variants {
  return {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: { duration: 0.4, ease: EASE_OUT, delay } },
  };
}
