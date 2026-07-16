interface SectionLabelProps {
  index: string; // e.g. "01"
  children: string; // e.g. "Evidence"
}

/**
 * Every section from here on renders its eyebrow through this component,
 * not a plain styled span. A screen reader user navigating by heading (a
 * primary way many of them skim a page) needs an actual <h2> per section —
 * without it, the visual "01 — EVIDENCE" label exists for sighted visitors
 * only, and the page has no real outline beneath the single Hero <h1>.
 */
export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-evidence">
      <span aria-hidden="true">{index} — </span>
      {children}
    </h2>
  );
}
