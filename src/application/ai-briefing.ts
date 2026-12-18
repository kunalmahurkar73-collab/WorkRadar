import { actorScope, evidenceForActor } from '../domain/work-items/scope';
import type { WorkItem } from '../domain/work-items/canonical';
import { evidenceAtSnapshot, type Evidence } from '../domain/sources/evidence';
import { validateBriefing, type BriefingOutput, type ContractViolation } from '../domain/ai/briefing-contract';
import type { BriefingInput, BriefingProvider, BriefingQuota } from './ports/ai-briefing-port';

export type BriefingFailure = ContractViolation | 'RUNTIME_AI_DISABLED' | 'QUOTA_DENIED' | 'PROVIDER_UNAVAILABLE';
export type BriefingResult =
  | { source: 'ai'; output: BriefingOutput }
  | { source: 'fallback'; reason: BriefingFailure; output: BriefingOutput }
  | { source: 'rejected'; code: 'UNKNOWN_ACTOR' | 'CLIENT_SCOPE_REJECTED' };

export interface BriefingRequest { readonly actor: string; readonly snapshot: string; readonly clientScope?: unknown }
export interface BriefingDeps { readonly provider: BriefingProvider; readonly quota: BriefingQuota }

// Deterministic rule fallback: uses only in-scope items and evidence admissible at the snapshot cutoff.
function ruleFallback(items: readonly WorkItem[], admissible: readonly Evidence[]): BriefingOutput {
  return {
    claims: items
      .map(item => ({ text: `${item.id} ${item.title}`, itemId: item.id, evidenceIds: admissible.filter(row => row.workItemId === item.id).map(row => row.fixtureId) }))
      .filter(claim => claim.evidenceIds.length > 0),
  };
}

export async function generateBriefing(request: BriefingRequest, deps: BriefingDeps, items: readonly WorkItem[], evidence: readonly Evidence[]): Promise<BriefingResult> {
  if (request.clientScope !== undefined) return { source: 'rejected', code: 'CLIENT_SCOPE_REJECTED' };
  const scope = actorScope(request.actor, items);
  if (!scope.ok) return { source: 'rejected', code: 'UNKNOWN_ACTOR' };
  const scopedItems = scope.value;
  const scopedEvidence = evidenceForActor(request.actor, evidence, items);
  if (!scopedEvidence.ok) return { source: 'rejected', code: 'UNKNOWN_ACTOR' };
  const admissible = evidenceAtSnapshot(scopedEvidence.value, request.snapshot);
  const fallback = (reason: BriefingFailure): BriefingResult => ({ source: 'fallback', reason, output: ruleFallback(scopedItems, admissible) });

  if (deps.provider.kind !== 'fake') return fallback('RUNTIME_AI_DISABLED');
  if (!deps.quota.consume(request.actor)) return fallback('QUOTA_DENIED');

  const input: BriefingInput = { actor: request.actor, snapshot: request.snapshot, items: scopedItems, evidence: admissible };
  let raw: unknown;
  try {
    raw = await deps.provider.generate(input);
  } catch {
    return fallback('PROVIDER_UNAVAILABLE');
  }
  const checked = validateBriefing(raw, scopedEvidence.value, new Set(scopedItems.map(item => item.id)), request.snapshot);
  if (!checked.ok) return fallback(checked.code);
  return { source: 'ai', output: checked.value };
}
