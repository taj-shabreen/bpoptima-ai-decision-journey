interface MonoTagProps {
  children: React.ReactNode;
  tone?: 'evidence' | 'dim';
  className?: string;
}

/**
 * The small monospace label used for section eyebrows (`EVIDENCE → RULES →
 * AUDIT`), rule IDs, and audit tags throughout the site. Deliberately knows
 * nothing about what it's labeling — it belongs in `ui/`, not `trace/`,
 * because a "rule" or "audit entry" component would import this, not the
 * other way around.
 */
export function MonoTag({ children, tone = 'dim', className = '' }: MonoTagProps) {
  const toneClass = tone === 'evidence' ? 'text-evidence' : 'text-text-dim';
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-[0.12em] ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
