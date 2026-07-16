import { useEffect, useRef } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { AuditLog } from '@/components/trace/AuditLog';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTraceStore } from '@/store/traceStore';
import { scenarios } from '@/lib/scenarios';
import { createAuditTrailTimeline } from '@/lib/gsapTimelines';

const SEED_STAGGER_MS = 220;

export function AuditTrail() {
  const activeScenario = useTraceStore((s) => s.activeScenario);
  const scenario = scenarios[activeScenario];
  const appendAudit = useTraceStore((s) => s.appendAudit);
  const reducedMotion = useReducedMotion();

  const hasEnteredRef = useRef(false);
  const seededKeysRef = useRef<Set<string>>(new Set());
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function seedScenario(key: string) {
    if (seededKeysRef.current.has(key)) return;
    seededKeysRef.current.add(key);
    const seed = scenarios[key as keyof typeof scenarios].auditSeed;
    seed.forEach((event, i) => {
      const timeout = setTimeout(() => appendAudit(event), i * SEED_STAGGER_MS);
      timeoutsRef.current.push(timeout);
    });
  }

  const sectionRef = useScrollTimeline<HTMLElement>(
    ({ trigger }) =>
      createAuditTrailTimeline({
        trigger,
        onEnter: () => {
          hasEnteredRef.current = true;
          seedScenario(scenario.key);
        },
      }),
    // Deliberately no scenario.key in deps: this ScrollTrigger only needs to
    // fire once, ever, on first entering view — reseeding on scenario
    // change is handled below by the plain effect instead, since that's a
    // store-state reaction, not a scroll event.
    { reducedMotion, deps: [] }
  );

  // Covers the other ordering: visitor already scrolled past AuditTrail
  // once, then goes back up to Decision and picks the other case. The
  // ScrollTrigger above won't fire again (once: true), so this seeds the
  // newly active scenario directly the moment it changes.
  useEffect(() => {
    if (hasEnteredRef.current) seedScenario(scenario.key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.key]);

  useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <section
      id="audit-trail"
      ref={sectionRef}
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-24 sm:px-8"
      aria-label="Audit trail — every step, timestamped"
    >
      <div>
        <SectionLabel index="05">Every Step, Timestamped</SectionLabel>
        <p className="mt-2 max-w-md font-body text-[15px] text-text-dim">
          This is the same trail a regulator would ask for.
        </p>
      </div>

      <AuditLog />
    </section>
  );
}
