import { useRef } from 'react';
import { useTraceStore } from '@/store/traceStore';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ConnectorStub } from './ConnectorStub';
import type { EvidenceField } from '@/lib/types';

interface FieldSpanProps {
  field: EvidenceField;
  registerUnderlineRef: (key: string, el: HTMLSpanElement | null) => void;
}

/**
 * A real <button>, not a div with role="button" — a div needs manual
 * onKeyDown handling to fire on Enter/Space, and it's easy to get that
 * subtly wrong (miss Space, or double-fire). A native button gets keyboard
 * activation for free and is the same pattern Hero already uses for its
 * mini-trace card, so the two interactive surfaces on the page behave
 * identically to assistive tech.
 *
 * Hover/focus (lock/unlock) only toggle the visual highlight and connector
 * stub — they do NOT write to the audit log. Mouse movement and tab-order
 * navigation both fire constantly and incidentally; logging every hover
 * would flood Section 6's audit trail with noise before a visitor has done
 * anything deliberate. Only `onClick` (a real activation — mouse click,
 * tap, or Enter/Space on a focused button) logs a FIELD_INSPECTED entry.
 */
export function FieldSpan({ field, registerUnderlineRef }: FieldSpanProps) {
  const activeFieldKey = useTraceStore((s) => s.activeFieldKey);
  const setActiveField = useTraceStore((s) => s.setActiveField);
  const appendAudit = useTraceStore((s) => s.appendAudit);
  const reducedMotion = useReducedMotion();
  const isActive = activeFieldKey === field.key;

  // Touch has no hover — a tap both activates and previews. Holding the
  // lock for 2s (rather than clearing it immediately) mirrors what a mouse
  // user gets "for free" by leaving the cursor in place, matching the
  // spec's responsive-behavior note for this exact interaction.
  const tapHoldTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function lock() {
    setActiveField(field.key);
  }
  function handleActivate() {
    setActiveField(field.key);
    appendAudit({
      tag: 'FIELD_INSPECTED',
      detail: `field="${field.key}" source_span_located=true`,
    });
    if (tapHoldTimeout.current) clearTimeout(tapHoldTimeout.current);
    tapHoldTimeout.current = setTimeout(() => setActiveField(null), 2000);
  }

  return (
    <button
      type="button"
      onMouseEnter={lock}
      onMouseLeave={() => setActiveField(null)}
      onFocus={lock}
      onBlur={() => setActiveField(null)}
      onClick={handleActivate}
      aria-pressed={isActive}
      aria-label={`${field.label}: ${field.value}. Activate to trace this value to its source.`}
      className={`flex w-full items-center justify-between gap-3 rounded-sm px-2 py-1 text-left font-mono text-[13px] outline-none transition-colors duration-150 ${
        isActive ? 'bg-evidence/15' : 'hover:bg-black/[0.04]'
      }`}
    >
      <span>
        <span className="text-black/50">{field.label}: </span>
        <span className="relative inline-block text-black">
          {field.value}
          <span
            ref={(el) => registerUnderlineRef(field.key, el)}
            aria-hidden="true"
            style={{ clipPath: reducedMotion ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
            className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-evidence"
          />
        </span>
      </span>
      <ConnectorStub active={isActive} reducedMotion={reducedMotion} />
    </button>
  );
}
