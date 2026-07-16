import { gsap } from 'gsap';
import { STAGGER_FIELD, STAGGER_RULE } from './motion';

interface EvidenceTimelineRefs {
  trigger: HTMLElement;
  docEl: HTMLElement | null;
  underlineEls: HTMLElement[];
  /** True below the 768px breakpoint — see hooks/useIsMobile.ts for why
   *  this is the one responsive concern that can't be a Tailwind class. */
  isMobile: boolean;
}

/**
 * Section 2 — Evidence.
 *
 * Scrubbed (not autoplay-on-a-timer) to the visitor's own scroll position:
 * scrolling slowly plays it slowly, scrolling fast plays it fast, scrolling
 * back up reverses it. That's the deliberate choice per the storyboard —
 * an autoplaying reveal would trigger the instant the section entered
 * view and be finished before a fast scroller ever saw it register as
 * caused by *their* scrolling.
 *
 * `ease: 'none'` throughout: for a scrubbed tween, GSAP's `scrub` value is
 * already what supplies the "weight" (0.6 here — see Evidence.tsx), by
 * smoothing the timeline's progress toward the scroll position with a
 * short lag. Adding a further eased curve on top of that would make the
 * animation fight its own scroll-linked input rather than track it, which
 * reads as laggy/rubbery instead of premium. Eased curves are reserved for
 * state-driven Framer Motion transitions elsewhere on the page (hover,
 * click, mount) — this is the one deliberate exception to "every duration
 * comes from lib/motion.ts", because a scrubbed timeline's duration units
 * aren't real seconds, they're proportions of scroll distance.
 */
export function createEvidenceTimeline({
  trigger,
  docEl,
  underlineEls,
  isMobile,
}: EvidenceTimelineRefs) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: isMobile ? true : 0.6,
    },
  });

  if (docEl) {
    tl.fromTo(docEl, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' });
  }

  if (underlineEls.length) {
    // The "document reads itself" moment: each field's gold underline bar
    // sweeps in via clip-path (not opacity — see spec), one at a time,
    // 90ms of scrubbed-timeline distance apart. The document's actual text
    // is visible the whole time; only the highlight animates, because a
    // real evidence document doesn't need to "appear" — it's already there.
    tl.to(
      underlineEls,
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 0.3,
        stagger: STAGGER_FIELD,
        ease: 'none',
      },
      '-=0.1'
    );
  }

  return tl;
}

interface ExtractionTimelineRefs {
  trigger: HTMLElement;
  panelEl: HTMLElement | null;
  rowEls: HTMLElement[];
  isMobile: boolean;
}

/**
 * Section 3 — Extraction.
 *
 * Same scrubbed-to-scroll-position approach as Evidence, and deliberately
 * the same STAGGER_FIELD (90ms) cadence — the spec calls for Extraction's
 * reveal to continue Evidence's rhythm rather than reset it, since both
 * are dramatizing the same underlying "document → structured fields"
 * moment from two sides. Where Evidence's fields sweep a highlight under
 * already-visible text, these rows are the fields *appearing* — a plain
 * opacity + 12px upward slide, per the spec's explicit note not to layer
 * a second reveal technique on top of Evidence's just because the library
 * offers one; one animation idea per section is the discipline.
 */
export function createExtractionTimeline({
  trigger,
  panelEl,
  rowEls,
  isMobile,
}: ExtractionTimelineRefs) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: isMobile ? true : 0.6,
    },
  });

  if (panelEl) {
    tl.fromTo(panelEl, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' });
  }

  if (rowEls.length) {
    tl.fromTo(
      rowEls,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.3, stagger: STAGGER_FIELD, ease: 'none' },
      '-=0.1'
    );
  }

  return tl;
}

interface RulesTimelineRefs {
  trigger: HTMLElement;
  blockEl: HTMLElement | null;
  conditionIconEls: HTMLElement[];
  isMobile: boolean;
}

/**
 * Section 4 — Rules.
 *
 * Uses STAGGER_RULE (0.4), not STAGGER_FIELD — this is the one section
 * where the storyboard calls for the pacing to visibly slow down, because
 * it carries the single most trust-critical sentence on the page ("the
 * model reads, it never decides"). A visitor should be able to *read* each
 * condition resolve, not just perceive that something animated.
 */
export function createRulesTimeline({ trigger, blockEl, conditionIconEls, isMobile }: RulesTimelineRefs) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 70%',
      end: 'bottom 40%',
      scrub: isMobile ? true : 0.6,
    },
  });

  if (blockEl) {
    tl.fromTo(blockEl, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' });
  }

  if (conditionIconEls.length) {
    tl.to(
      conditionIconEls,
      { opacity: 1, duration: 0.2, stagger: STAGGER_RULE, ease: 'none' },
      '+=0.1'
    );
  }

  return tl;
}

interface DecisionTimelineRefs {
  trigger: HTMLElement;
  cardEls: HTMLElement[];
  isMobile: boolean;
}

/**
 * Section 5 — Decision.
 *
 * Just a staggered entrance — both cards fade/slide up together, 100ms
 * apart. No outcome-specific flourish (no bounce on the auto-approved
 * card, no shake on the escalated one): the storyboard is explicit that a
 * resolving decision should read as quiet regardless of which way it
 * resolved, so the animation treats both cards identically.
 */
export function createDecisionTimeline({ trigger, cardEls, isMobile }: DecisionTimelineRefs) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: isMobile ? true : 0.6,
    },
  });

  if (cardEls.length) {
    tl.fromTo(
      cardEls,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.1, ease: 'none' }
    );
  }

  return tl;
}

/**
 * Section 6 — AuditTrail.
 *
 * Every other factory in this file builds a scrubbed tween — a continuous
 * visual property tracked to scroll position. Seeding audit-log entries
 * isn't continuous; it's a discrete "this section came into view, dispatch
 * these events" moment. Using `scrub` here would mean inventing a fake
 * continuous property just to satisfy a pattern that doesn't fit — instead
 * this ScrollTrigger has no scrub and fires `onEnter` once, which is the
 * honest tool for a one-time event rather than an animated property.
 */
export function createAuditTrailTimeline({
  trigger,
  onEnter,
}: {
  trigger: HTMLElement;
  onEnter: () => void;
}) {
  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      once: true,
      onEnter,
    },
  });
}
