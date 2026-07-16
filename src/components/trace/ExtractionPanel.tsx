import { forwardRef } from 'react';
import { ExtractionRow } from './ExtractionRow';
import type { ExtractedField } from '@/lib/types';

interface ExtractionPanelProps {
  fields: ExtractedField[];
  schemaName: string;
  registerRowRef: (key: string, el: HTMLButtonElement | null) => void;
}

/**
 * Evidence's DocumentCard is a light "paper" surface because it represents
 * a physical document. This panel is dark and monospace because it
 * represents structured data — same page, deliberately different
 * material, so the eye reads "this is a different kind of thing" without
 * needing a caption to say so.
 */
export const ExtractionPanel = forwardRef<HTMLDivElement, ExtractionPanelProps>(
  ({ fields, schemaName, registerRowRef }, ref) => {
    return (
      <div ref={ref} className="rounded border border-line bg-ink-raised px-5 py-5 sm:px-6 sm:py-6">
        <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-text-dim">
          schema: {schemaName}
        </p>
        <div className="font-mono text-[12.5px] text-text-dim">{'{'}</div>
        <div className="flex flex-col gap-0.5 pl-3">
          {fields.map((field) => (
            <ExtractionRow key={field.key} field={field} registerRowRef={registerRowRef} />
          ))}
        </div>
        <div className="font-mono text-[12.5px] text-text-dim">{'}'}</div>
      </div>
    );
  }
);

ExtractionPanel.displayName = 'ExtractionPanel';
