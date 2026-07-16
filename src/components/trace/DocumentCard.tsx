import { forwardRef } from 'react';
import { FieldSpan } from './FieldSpan';
import type { EvidenceField } from '@/lib/types';

interface DocumentCardProps {
  title: string;
  fields: EvidenceField[];
  registerUnderlineRef: (key: string, el: HTMLSpanElement | null) => void;
}

/**
 * Lives in trace/, not ui/ — it renders real GroundSet document content
 * (title, fields), unlike ui/'s content-agnostic primitives. Forwards its
 * ref so Evidence.tsx can hand the container straight to GSAP's `fromTo`
 * entrance tween without needing a second wrapper element just to hold a ref.
 */
export const DocumentCard = forwardRef<HTMLDivElement, DocumentCardProps>(
  ({ title, fields, registerUnderlineRef }, ref) => {
    return (
      <div
        ref={ref}
        className="rounded bg-paper px-6 py-6 text-left shadow-[0_1px_2px_rgba(0,0,0,0.15)] sm:px-8 sm:py-8"
      >
        <p className="mb-4 font-display text-[15px] font-semibold text-[#1a1d22] sm:text-base">
          {title}
        </p>
        <div className="flex flex-col gap-1">
          {fields.map((field) => (
            <FieldSpan key={field.key} field={field} registerUnderlineRef={registerUnderlineRef} />
          ))}
        </div>
      </div>
    );
  }
);

DocumentCard.displayName = 'DocumentCard';
