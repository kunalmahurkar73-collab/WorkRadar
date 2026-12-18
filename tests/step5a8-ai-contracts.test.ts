import { describe, expect, it } from 'vitest';
import { CANONICAL_WORK_ITEMS, SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';
import { generateBriefing, type BriefingDeps } from '../src/application/ai-briefing';
import { FakeBriefingProvider, type FakeBriefingMode } from '../src/adapters/ai/fake-briefing-provider';
import { validateBriefing } from '../src/domain/ai/briefing-contract';
import type { BriefingProvider } from '../src/application/ports/ai-briefing-port';

const quotaOf = (limit: number) => {
  const used = new Map<string, number>();
  return { consume: (actor: string) => { const n = used.get(actor) ?? 0; if (n >= limit) return false; used.set(actor, n + 1); return true; } };
};
const deps = (provider: BriefingProvider, limit = 10): BriefingDeps => ({ provider, quota: quotaOf(limit) });
const request = (actor: string, extra: Record<string, unknown> = {}) => ({ actor, snapshot: SNAPSHOT_AT, ...extra });

const lateEvidence = EVIDENCE_FIXTURES.find(row => row.documentedAt.kind === 'known' && Date.parse(row.documentedAt.value) > Date.parse(SNAPSHOT_AT))!;
const manager = 'Jordan Taylor';
const contributor = 'Maya Patel';
const otherItem = CANONICAL_WORK_ITEMS.find(item => item.owner !== contributor)!;

describe('Step 5A.8 AI contracts (runtime AI disabled; fake provider only)', () => {
  it('rejects client-supplied scope and unknown actors before any provider call', async () => {
    const provider = new FakeBriefingProvider('valid');
    expect(await generateBriefing(request(manager, { clientScope: ['DEMO-402'] }), deps(provider), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES)).toEqual({ source: 'rejected', code: 'CLIENT_SCOPE_REJECTED' });
    expect(await generateBriefing(request('Nobody Here'), deps(provider), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES)).toEqual({ source: 'rejected', code: 'UNKNOWN_ACTOR' });
    expect(provider.calls).toBe(0);
  });

  it('denies quota before calling the provider and falls back to rules', async () => {
    const provider = new FakeBriefingProvider('valid');
    const result = await generateBriefing(request(manager), deps(provider, 0), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(provider.calls).toBe(0);
    expect(result).toMatchObject({ source: 'fallback', reason: 'QUOTA_DENIED' });
  });

  it('accepts a valid fake output that cites in-scope, at-cutoff, entailed evidence', async () => {
    const provider = new FakeBriefingProvider('valid');
    const result = await generateBriefing(request(manager), deps(provider), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(result.source).toBe('ai');
    if (result.source !== 'ai') return;
    expect(result.output.claims.length).toBeGreaterThan(0);
    for (const claim of result.output.claims) for (const id of claim.evidenceIds) {
      const row = EVIDENCE_FIXTURES.find(e => e.fixtureId === id)!;
      expect(row.workItemId).toBe(claim.itemId);
      expect(Date.parse((row.documentedAt as { value: string }).value)).toBeLessThanOrEqual(Date.parse(SNAPSHOT_AT));
    }
  });

  it.each([
    ['outage', 'PROVIDER_UNAVAILABLE'],
    ['malformed', 'MALFORMED'],
    ['unknown-evidence', 'UNKNOWN_EVIDENCE'],
  ] as const)('falls back on provider %s with reason %s', async (mode, reason) => {
    const result = await generateBriefing(request(manager), deps(new FakeBriefingProvider(mode as FakeBriefingMode)), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(result).toMatchObject({ source: 'fallback', reason });
  });

  it('rejects an item outside the actor scope', async () => {
    const provider = new FakeBriefingProvider('out-of-scope', { otherItemId: otherItem.id });
    const result = await generateBriefing(request(contributor), deps(provider), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(result).toMatchObject({ source: 'fallback', reason: 'OUT_OF_SCOPE' });
  });

  it('separates existence from cutoff: later evidence exists but is rejected at the 09:00 snapshot', async () => {
    const provider = new FakeBriefingProvider('late-evidence', { lateEvidenceId: lateEvidence.fixtureId, lateEvidenceItemId: lateEvidence.workItemId });
    const result = await generateBriefing(request(manager), deps(provider), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(result).toMatchObject({ source: 'fallback', reason: 'NOT_AT_CUTOFF' });
  });

  it('rejects evidence that exists but does not entail the claimed item', async () => {
    const scoped = EVIDENCE_FIXTURES.find(row => row.documentedAt.kind === 'known' && Date.parse(row.documentedAt.value) <= Date.parse(SNAPSHOT_AT) && row.workItemId !== CANONICAL_WORK_ITEMS[0].id)!;
    const provider = new FakeBriefingProvider('unentailed', { mismatchedItemId: CANONICAL_WORK_ITEMS[0].id });
    const result = await generateBriefing(request(manager), deps(provider), CANONICAL_WORK_ITEMS, [scoped]);
    expect(result).toMatchObject({ source: 'fallback', reason: 'NOT_ENTAILED' });
  });

  it('runtime provider is refused while runtime AI is disabled', async () => {
    let called = 0;
    const runtime: BriefingProvider = { kind: 'runtime', generate: async () => { called += 1; return { claims: [] }; } };
    const result = await generateBriefing(request(manager), deps(runtime), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(called).toBe(0);
    expect(result).toMatchObject({ source: 'fallback', reason: 'RUNTIME_AI_DISABLED' });
  });

  it('fallback cites only evidence admissible at the snapshot cutoff', async () => {
    const result = await generateBriefing(request(manager), deps(new FakeBriefingProvider('outage')), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    expect(result.source).toBe('fallback');
    if (result.source !== 'fallback') return;
    const ids = result.output.claims.flatMap(claim => claim.evidenceIds);
    expect(ids).not.toContain(lateEvidence.fixtureId);
    expect(ids.length).toBeGreaterThan(0);
  });

  it('does not mutate fixtures, inputs or caller state', async () => {
    const itemsBefore = JSON.stringify(CANONICAL_WORK_ITEMS);
    const evidenceBefore = JSON.stringify(EVIDENCE_FIXTURES);
    for (const mode of ['valid', 'outage', 'malformed'] as const) {
      await generateBriefing(request(manager), deps(new FakeBriefingProvider(mode)), CANONICAL_WORK_ITEMS, EVIDENCE_FIXTURES);
    }
    expect(JSON.stringify(CANONICAL_WORK_ITEMS)).toBe(itemsBefore);
    expect(JSON.stringify(EVIDENCE_FIXTURES)).toBe(evidenceBefore);
  });

  it('validator rejects empty, oversized and blank claims', () => {
    const scoped = EVIDENCE_FIXTURES;
    const ids = new Set(CANONICAL_WORK_ITEMS.map(item => item.id));
    expect(validateBriefing({ claims: [] }, scoped, ids, SNAPSHOT_AT)).toEqual({ ok: false, code: 'EMPTY' });
    expect(validateBriefing({ claims: [{ text: '   ', itemId: CANONICAL_WORK_ITEMS[0].id, evidenceIds: [scoped[0].fixtureId] }] }, scoped, ids, SNAPSHOT_AT)).toEqual({ ok: false, code: 'MALFORMED' });
    expect(validateBriefing({ claims: [{ text: 'x'.repeat(281), itemId: CANONICAL_WORK_ITEMS[0].id, evidenceIds: [scoped[0].fixtureId] }] }, scoped, ids, SNAPSHOT_AT)).toEqual({ ok: false, code: 'MALFORMED' });
  });
});
