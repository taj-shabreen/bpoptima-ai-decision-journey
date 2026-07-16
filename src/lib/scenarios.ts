import type { Scenario, ScenarioKey } from './types';

/**
 * Real, internally-consistent case data — every number here is arithmetically
 * correct against the rule it's evaluated by (loan_to_collateral_ratio really
 * is 2,400,000 / 2,050,000, etc.). This matters: the Rules section later
 * animates a real condition evaluation, and a visitor who does the math
 * should get the same answer the page shows.
 */
export const scenarios: Record<ScenarioKey, Scenario> = {
  loan: {
    key: 'loan',
    docRef: 'LN-88213',
    docTitle: 'Loan Application Summary — Ref. #LN-88213',
    evidenceFields: [
      { key: 'applicant_name', label: 'Applicant', value: 'Meridian Fabricators LLC' },
      { key: 'requested_amount', label: 'Requested Amount', value: '$2,400,000' },
      { key: 'annual_revenue', label: 'Annual Revenue (TTM)', value: '$6,150,000' },
      { key: 'existing_debt_service', label: 'Existing Debt Service', value: '$890,000' },
      { key: 'collateral_value', label: 'Collateral Appraised Value', value: '$2,050,000' },
      { key: 'years_operating', label: 'Years in Operation', value: '6' },
    ],
    extractedFields: [
      { key: 'applicant_name', label: 'applicant_name', value: '"Meridian Fabricators LLC"', confidence: 0.99 },
      { key: 'requested_amount', label: 'requested_amount', value: 2_400_000, confidence: 0.98 },
      { key: 'annual_revenue', label: 'annual_revenue', value: 6_150_000, confidence: 0.97 },
      { key: 'existing_debt_service', label: 'existing_debt_service', value: 890_000, confidence: 0.96 },
      { key: 'collateral_value', label: 'collateral_value', value: 2_050_000, confidence: 0.99 },
      { key: 'years_operating', label: 'years_operating', value: 6, confidence: 1.0 },
      { key: 'loan_to_collateral_ratio', label: 'loan_to_collateral_ratio', value: 1.17, confidence: 'derived' },
    ],
    ruleId: 'LOAN-UW-014',
    ruleVersion: '3',
    ruleLines: [
      [
        { text: 'RULE ', kind: 'plain' },
        { text: 'LOAN-UW-014', kind: 'ruleId' },
        { text: ' (v3)', kind: 'plain' },
      ],
      [
        { text: 'IF ', kind: 'keyword' },
        { text: 'loan_to_collateral_ratio > 1.10', kind: 'condition' },
      ],
      [
        { text: 'AND ', kind: 'keyword' },
        { text: 'years_operating >= 3', kind: 'condition' },
      ],
      [
        { text: 'THEN ', kind: 'keyword' },
        { text: 'route = "Manual Review — Senior Underwriter"', kind: 'result' },
      ],
      [
        { text: 'ELSE IF ', kind: 'keyword' },
        { text: 'loan_to_collateral_ratio <= 1.10', kind: 'plain' },
      ],
      [
        { text: 'THEN ', kind: 'keyword' },
        { text: 'route = "Auto-Approved — Tier 2"', kind: 'plain' },
      ],
    ],
    conditions: [
      { text: 'loan_to_collateral_ratio > 1.10', passed: true },
      { text: 'years_operating >= 3', passed: true },
    ],
    ruleHistory: 'v3 — modified by risk_team, 14 Jun 2026',
    outcome: 'review',
    statusLabel: 'Routed — Human Required',
    routeLabel: 'Manual Review — Senior Underwriter',
    reasonLine:
      'LOAN-UW-014 v3: loan_to_collateral_ratio 1.17 exceeds the 1.10 threshold with 6 years operating history.',
    heroField: { label: 'Requested Amount', value: '$2,400,000' },
    heroCitation: 'LOAN-UW-014 v3 triggered — ratio 1.17 > 1.10',
    auditSeed: [
      { tag: 'DOCUMENT_UPLOADED', detail: 'source="LN-88213.pdf" doc_hash=sha256:8f2a91e…' },
      { tag: 'OCR_COMPLETE', detail: 'pages=1 layout_parsed=true' },
      { tag: 'FIELDS_EXTRACTED', detail: 'model="GroundSet-Extract v2.3" fields=6 avg_conf=0.98' },
      { tag: 'RULES_EXECUTED', detail: 'rule_id=LOAN-UW-014 version=3 client_owned=true' },
      { tag: 'DECISION_RECORDED', detail: 'outcome="Manual Review — Senior Underwriter"' },
      { tag: 'AUDIT_HASH_GENERATED', detail: 'chain_hash=sha256:3d19c4a…' },
    ],
  },

  claim: {
    key: 'claim',
    docRef: 'CLM-14B',
    docTitle: 'Claim Intake — Water Damage, Unit 14B',
    evidenceFields: [
      { key: 'policy_type', label: 'Policy', value: 'HO-3 Standard' },
      { key: 'claimed_loss', label: 'Claimed Loss', value: '$38,400' },
      { key: 'prior_claims_24mo', label: 'Prior Claims (24mo)', value: '1' },
      { key: 'adjuster_estimate', label: 'Adjuster Estimate', value: '$34,100' },
      { key: 'policy_limit', label: 'Policy Limit (Water Rider)', value: '$50,000' },
      { key: 'photo_count', label: 'Photo Evidence Submitted', value: '6 images' },
    ],
    extractedFields: [
      { key: 'claimed_loss', label: 'claimed_loss', value: 38_400, confidence: 0.99 },
      { key: 'prior_claims_24mo', label: 'prior_claims_24mo', value: 1, confidence: 1.0 },
      { key: 'adjuster_estimate', label: 'adjuster_estimate', value: 34_100, confidence: 0.95 },
      { key: 'policy_limit', label: 'policy_limit', value: 50_000, confidence: 1.0 },
      { key: 'photo_count', label: 'photo_count', value: 6, confidence: 1.0 },
      { key: 'estimate_variance', label: 'estimate_variance', value: 0.112, confidence: 'derived' },
    ],
    ruleId: 'CLM-WD-007',
    ruleVersion: '5',
    ruleLines: [
      [
        { text: 'RULE ', kind: 'plain' },
        { text: 'CLM-WD-007', kind: 'ruleId' },
        { text: ' (v5)', kind: 'plain' },
      ],
      [
        { text: 'IF ', kind: 'keyword' },
        { text: 'claimed_loss <= policy_limit', kind: 'condition' },
      ],
      [
        { text: 'AND ', kind: 'keyword' },
        { text: 'prior_claims_24mo <= 1', kind: 'condition' },
      ],
      [
        { text: 'AND ', kind: 'keyword' },
        { text: 'estimate_variance <= 0.15', kind: 'condition' },
      ],
      [
        { text: 'THEN ', kind: 'keyword' },
        { text: 'route = "Auto-Approved — Direct Settlement"', kind: 'result' },
      ],
      [
        { text: 'ELSE ', kind: 'keyword' },
        { text: 'route = "Manual Review — Claims Adjuster"', kind: 'plain' },
      ],
    ],
    conditions: [
      { text: 'claimed_loss <= policy_limit', passed: true },
      { text: 'prior_claims_24mo <= 1', passed: true },
      { text: 'estimate_variance <= 0.15', passed: true },
    ],
    ruleHistory: 'v5 — modified by claims_ops, 2 Jul 2026',
    outcome: 'ok',
    statusLabel: 'Routed — No Human Required',
    routeLabel: 'Auto-Approved — Direct Settlement',
    reasonLine:
      'CLM-WD-007 v5: within policy limit, single prior claim, 11.2% estimate variance — under all thresholds.',
    heroField: { label: 'Claimed Loss', value: '$38,400' },
    heroCitation: 'CLM-WD-007 v5 triggered — within all thresholds',
    auditSeed: [
      { tag: 'DOCUMENT_UPLOADED', detail: 'source="claim_14B.pdf" doc_hash=sha256:2c71fd9…' },
      { tag: 'OCR_COMPLETE', detail: 'pages=1 layout_parsed=true' },
      { tag: 'FIELDS_EXTRACTED', detail: 'model="GroundSet-Extract v2.3" fields=5 avg_conf=0.99' },
      { tag: 'RULES_EXECUTED', detail: 'rule_id=CLM-WD-007 version=5 client_owned=true' },
      { tag: 'DECISION_RECORDED', detail: 'outcome="Auto-Approved — Direct Settlement"' },
      { tag: 'AUDIT_HASH_GENERATED', detail: 'chain_hash=sha256:9a04ee1…' },
    ],
  },
};

export const scenarioList = Object.values(scenarios);

/**
 * Decision (Section 5) needs a "Confidence" figure per its brief, but this
 * product's whole pitch is that the *decision* is deterministic, not
 * probabilistic — putting a confidence percentage on the decision itself
 * would quietly contradict "the model reads, it never decides." What
 * legitimately has a confidence score is the extraction step (OCR/parsing
 * is genuinely probabilistic); this averages the real per-field confidence
 * values already in extractedFields rather than introducing a new,
 * separately-invented number. Decision.tsx labels this explicitly as
 * "Evidence Confidence", not "Decision Confidence" — the distinction is
 * the point.
 */
export function evidenceConfidence(scenario: Scenario): number {
  const numeric = scenario.extractedFields
    .map((f) => f.confidence)
    .filter((c): c is number => typeof c === 'number');
  return numeric.reduce((sum, c) => sum + c, 0) / numeric.length;
}
