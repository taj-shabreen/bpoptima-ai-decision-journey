import { motion, AnimatePresence } from 'framer-motion';
import { useTraceStore } from '@/store/traceStore';

/**
 * This is the one component on the page allowed to keep changing after a
 * visitor stops scrolling — a real audit trail doesn't pause when you stop
 * watching it, and a log that only updates while scroll-scrubbed would
 * quietly undercut its own premise. Every other section's motion is tied
 * to scroll position; this one is tied to store state instead, which is
 * why it's a plain Framer Motion list, not a GSAP timeline.
 *
 * aria-live is scoped to just this region, not the page — a screen reader
 * announcing every scroll-driven reveal elsewhere would be overwhelming;
 * announcing new audit entries specifically is the one place that's
 * actually useful to hear as it happens.
 */
export function AuditLog() {
  const auditLog = useTraceStore((s) => s.auditLog);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Audit trail, most recent first"
      className="max-h-[420px] overflow-y-auto rounded border border-line bg-ink-raised px-4 py-3 font-mono text-[11.5px] sm:px-5"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {auditLog.map((entry) => (
          <motion.div
            key={entry.id}
            layout
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-[86px_1fr] items-baseline gap-x-3 gap-y-0.5 border-b border-line/60 py-1.5 last:border-none sm:grid-cols-[86px_170px_1fr]"
          >
            <span className="text-text-dim">{entry.timestamp}</span>
            <span className="text-evidence">{entry.tag}</span>
            <span className="col-span-2 truncate text-text-dim sm:col-span-1">{entry.detail}</span>
          </motion.div>
        ))}
      </AnimatePresence>
      {auditLog.length === 0 && (
        <p className="py-2 text-text-dim">Scroll through the case above — every step logs here.</p>
      )}
    </div>
  );
}
