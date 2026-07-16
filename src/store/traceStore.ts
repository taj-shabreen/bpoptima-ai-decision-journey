import { create } from 'zustand';
import type { AuditEntry, Persona, ScenarioKey } from '@/lib/types';
import { fakeHash } from '@/lib/hash';

interface TraceStore {
  activeScenario: ScenarioKey;
  persona: Persona;
  auditLog: AuditEntry[];
  /** The evidence/extraction field currently highlighted, or null. Lives
   *  here — not in Evidence's local state — because Extraction (Section 3)
   *  needs to react to the same value to re-highlight its matching row,
   *  and later, hovering an Extraction row needs to highlight back into
   *  Evidence. One shared key avoids two components needing to agree on
   *  a prop-drilled channel between sections that don't otherwise talk. */
  activeFieldKey: string | null;
  setScenario: (scenario: ScenarioKey) => void;
  setPersona: (persona: Persona) => void;
  setActiveField: (key: string | null) => void;
  /** Appends one entry to the audit log. Called from many components across
   *  many sections (Hero's click, a field hover in Evidence, a scenario
   *  switch in Decision) — centralizing it here is what lets AuditTrail
   *  show a trail that reflects the whole page, not just its own section. */
  appendAudit: (entry: Pick<AuditEntry, 'tag' | 'detail'>) => void;
}

const MAX_AUDIT_ENTRIES = 30;

export const useTraceStore = create<TraceStore>((set) => ({
  activeScenario: 'loan',
  persona: 'risk',
  auditLog: [],
  activeFieldKey: null,

  setScenario: (scenario) => set({ activeScenario: scenario }),
  setPersona: (persona) => set({ persona }),
  setActiveField: (key) => set({ activeFieldKey: key }),

  appendAudit: ({ tag, detail }) =>
    set((state) => {
      const entry: AuditEntry = {
        id: `${Date.now()}-${fakeHash(4)}`,
        timestamp: new Date().toTimeString().slice(0, 8),
        tag,
        detail,
      };
      // Newest first, capped — an unbounded log is a real (if minor) memory
      // leak on a page a visitor could leave open and keep interacting with.
      return { auditLog: [entry, ...state.auditLog].slice(0, MAX_AUDIT_ENTRIES) };
    }),
}));
