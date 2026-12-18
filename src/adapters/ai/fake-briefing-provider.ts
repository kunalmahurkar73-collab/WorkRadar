import type { BriefingInput, BriefingProvider } from '../../application/ports/ai-briefing-port';

// Step 5A.8 fake provider. Deterministic and offline; used only for contract, fallback and no-mutation tests.
export type FakeBriefingMode = 'valid' | 'outage' | 'malformed' | 'out-of-scope' | 'late-evidence' | 'unentailed' | 'unknown-evidence';
export interface FakeBriefingOptions {
  readonly otherItemId?: string;
  readonly lateEvidenceId?: string;
  readonly lateEvidenceItemId?: string;
  readonly mismatchedItemId?: string;
}

export class FakeBriefingProvider implements BriefingProvider {
  readonly kind = 'fake' as const;
  calls = 0;
  constructor(private readonly mode: FakeBriefingMode = 'valid', private readonly options: FakeBriefingOptions = {}) {}

  async generate(input: BriefingInput): Promise<unknown> {
    this.calls += 1;
    const firstEvidence = input.evidence[0]?.fixtureId ?? 'UNKNOWN';
    switch (this.mode) {
      case 'outage': throw new Error('fake provider outage');
      case 'malformed': return { claims: 'not-an-array' };
      case 'out-of-scope': return { claims: [{ text: 'Out of scope claim', itemId: this.options.otherItemId ?? 'DEMO-999', evidenceIds: [firstEvidence] }] };
      case 'late-evidence': return { claims: [{ text: 'Late evidence claim', itemId: this.options.lateEvidenceItemId ?? 'DEMO-402', evidenceIds: [this.options.lateEvidenceId ?? firstEvidence] }] };
      case 'unentailed': return { claims: [{ text: 'Mismatched claim', itemId: this.options.mismatchedItemId ?? input.items[0]?.id ?? 'DEMO-402', evidenceIds: [firstEvidence] }] };
      case 'unknown-evidence': return { claims: [{ text: 'Unknown evidence claim', itemId: input.items[0]?.id ?? 'DEMO-402', evidenceIds: ['NOT-A-FIXTURE'] }] };
      case 'valid':
        return {
          claims: input.items
            .map(item => ({ text: `${item.id} needs review`, itemId: item.id, evidenceIds: input.evidence.filter(row => row.workItemId === item.id).map(row => row.fixtureId) }))
            .filter(claim => claim.evidenceIds.length > 0),
        };
    }
  }
}
