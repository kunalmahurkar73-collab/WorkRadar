import { evidenceAtSnapshot, type Evidence } from '../sources/evidence';

// Step 5A.8 contract (D72, D74; AIR-003/009/014/016). Runtime AI is disabled; this validates
// outputs from a fake provider only. Existence, cutoff and entailment are checked separately.

export interface BriefingClaim { readonly text: string; readonly itemId: string; readonly evidenceIds: readonly string[] }
export interface BriefingOutput { readonly claims: readonly BriefingClaim[] }
export type ContractViolation = 'MALFORMED' | 'EMPTY' | 'OUT_OF_SCOPE' | 'UNKNOWN_EVIDENCE' | 'NOT_AT_CUTOFF' | 'NOT_ENTAILED';
export type ContractResult = { ok: true; value: BriefingOutput } | { ok: false; code: ContractViolation };

const MAX_TEXT_LENGTH = 280;

export function validateBriefing(
  raw: unknown,
  scopedEvidence: readonly Evidence[],
  scopedItemIds: ReadonlySet<string>,
  cutoff: string,
): ContractResult {
  const fail = (code: ContractViolation): ContractResult => ({ ok: false, code });
  if (typeof raw !== 'object' || raw === null || !Array.isArray((raw as { claims?: unknown }).claims)) return fail('MALFORMED');
  const claims = (raw as { claims: unknown[] }).claims;
  if (claims.length === 0) return fail('EMPTY');
  const admissible = new Set(evidenceAtSnapshot(scopedEvidence, cutoff).map(row => row.fixtureId));
  const parsed: BriefingClaim[] = [];
  for (const claim of claims) {
    if (typeof claim !== 'object' || claim === null) return fail('MALFORMED');
    const { text, itemId, evidenceIds } = claim as Record<string, unknown>;
    if (typeof text !== 'string' || text.trim() === '' || text.length > MAX_TEXT_LENGTH) return fail('MALFORMED');
    if (typeof itemId !== 'string') return fail('MALFORMED');
    if (!Array.isArray(evidenceIds) || evidenceIds.length === 0 || !evidenceIds.every(id => typeof id === 'string')) return fail('MALFORMED');
    if (!scopedItemIds.has(itemId)) return fail('OUT_OF_SCOPE');
    const ids = evidenceIds as string[];
    for (const id of ids) {
      const row = scopedEvidence.find(candidate => candidate.fixtureId === id);
      if (!row) return fail('UNKNOWN_EVIDENCE');
      if (!admissible.has(id)) return fail('NOT_AT_CUTOFF');
      if (row.workItemId !== itemId) return fail('NOT_ENTAILED');
    }
    parsed.push({ text, itemId, evidenceIds: ids });
  }
  return { ok: true, value: { claims: parsed } };
}
