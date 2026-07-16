/**
 * Shared domain types for the decision-trace data model.
 *
 * These are intentionally broader than what Hero alone needs — Evidence,
 * Extraction, Rules, Decision, and AuditTrail all consume the same
 * `Scenario` shape later, so getting this right once now avoids widening
 * or reshaping it mid-build when Section 2 lands.
 */

export type ScenarioKey = 'loan' | 'claim';
export type Persona = 'risk' | 'eng' | 'investor';
export type DecisionOutcome = 'ok' | 'review' | 'reject';

export interface EvidenceField {
  /** Machine key, matches the extracted field's key for cross-highlighting. */
  key: string;
  label: string;
  value: string;
}

export interface ExtractedField {
  key: string;
  label: string;
  value: string | number;
  /** A confidence score, or the literal string 'derived' for computed ratios. */
  confidence: number | 'derived';
}

export interface RuleLine {
  text: string;
  kind: 'keyword' | 'condition' | 'ruleId' | 'plain' | 'result';
}

/** One IF/AND clause, evaluated against the scenario's real extracted
 *  values — `passed` isn't a design choice, it's the actual arithmetic
 *  result (see scenarios.ts's comment on why every number is real). */
export interface RuleCondition {
  text: string;
  passed: boolean;
}

export interface Scenario {
  key: ScenarioKey;
  docRef: string;
  docTitle: string;
  evidenceFields: EvidenceField[];
  extractedFields: ExtractedField[];
  ruleId: string;
  ruleVersion: string;
  /** One entry per visual line of pseudocode; each line is itself a list of
   *  styled fragments (keyword/condition/ruleId/plain/result). Rules
   *  (Section 4) renders one row per line and matches 'condition'-kind
   *  fragments against `conditions[]` by exact text to know which line
   *  gets a pass/fail icon. */
  ruleLines: RuleLine[][];
  /** Parallel to ruleLines' 'condition'-kind entries, but reduced to just
   *  {text, passed} — Rules (Section 4) evaluates and reveals these one at
   *  a time; ruleLines stays the full pseudocode display, this is the
   *  evaluation data. */
  conditions: RuleCondition[];
  /** One line for the "view rule history" toggle — proves the rule is
   *  client-owned and versioned, not baked into the model. */
  ruleHistory: string;
  outcome: DecisionOutcome;
  statusLabel: string;
  routeLabel: string;
  reasonLine: string;
  /** The single most legible number for Hero's condensed preview. */
  heroField: { label: string; value: string };
  /** Short form of reasonLine for Hero's condensed preview — one line, no verb padding. */
  heroCitation: string;
  /** The canonical pipeline events AuditTrail seeds once this scenario is
   *  actually viewed — distinct from the ad-hoc FIELD_INSPECTED/SCENARIO_SEEDED
   *  entries interactions fire elsewhere; these are the "this case happened"
   *  events, in order. */
  auditSeed: { tag: string; detail: string }[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  tag: string;
  detail: string;
}
