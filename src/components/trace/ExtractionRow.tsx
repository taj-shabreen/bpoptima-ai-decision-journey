import { useRef } from 'react';
import { useTraceStore } from '@/store/traceStore';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ConnectorStub } from './ConnectorStub';
import type { ExtractedField } from '@/lib/types';

interface ExtractionRowProps {
  field: ExtractedField;
  registerRowRef: (key: string, el: HTMLButtonElement | null) => void;
}

/**
 * Deliberately the same interaction contract as FieldSpan: hover/focus only
 * toggles the shared `activeFieldKey` lock (no audit entry — incidental
 * navigation shouldn't write to the trail), a real click/tap logs a
 * FIELD_TRACED entry and holds the lock 2s for touch. Two components with
 * the same job should behave identically, not merely similarly.
 */
export function ExtractionRow({ field, registerRowRef }: ExtractionRowProps) {
  const activeFieldKey = useTraceStore((s) => s.activeFieldKey);
  const setActiveField = useTraceStore((s) => s.setActiveField);
  const appendAudit = useTraceStore((s) => s.appendAudit);
  const reducedMotion = useReducedMotion();
  const isActive = activeFieldKey === field.key;

  const tapHoldTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleActivate() {
    setActiveField(field.key);
    appendAudit({
      tag: 'FIELD_TRACED',
      detail: `field="${field.key}" cross_referenced_with_evidence=true`,
    });
    if (tapHoldTimeout.current) clearTimeout(tapHoldTimeout.current);
    tapHoldTimeout.current = setTimeout(() => setActiveField(null), 2000);
  }

  const confidenceLabel =
    field.confidence === 'derived' ? 'derived' : `${Math.round(field.confidence * 100)}%`;

  return (
    <button
      ref={(el) => registerRowRef(field.key, el)}
      type="button"
      onMouseEnter={() => setActiveField(field.key)}
      onMouseLeave={() => setActiveField(null)}
      onFocus={() => setActiveField(field.key)}
      onBlur={() => setActiveField(null)}
      onClick={handleActivate}
      aria-pressed={isActive}
      aria-label={`${field.label}: ${field.value}, confidence ${confidenceLabel}. Activate to cross-reference this with its source evidence.`}
      className={`flex w-full items-center justify-between gap-3 rounded-sm px-2 py-1 text-left font-mono text-[12.5px] outline-none transition-colors duration-150 ${
        isActive ? 'bg-evidence/10' : 'hover:bg-white/[0.03]'
      }`}
    >
      <span className="flex items-center gap-2">
        <ConnectorStub active={isActive} reducedMotion={reducedMotion} direction="left" />
        <span className="text-[#8FB8D6]">"{field.label}"</span>
        <span className="text-text-dim">:</span>
        <span className="text-text">{field.value}</span>
      </span>
      <span className="whitespace-nowrap text-[10.5px] text-text-dim">{confidenceLabel}</span>
    </button>
  );
}
