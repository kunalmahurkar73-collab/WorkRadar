import type { WorkItem } from '../../domain/work-items/canonical';
import type { Evidence } from '../../domain/sources/evidence';

// Step 5A.8 port. Only a fake implementation exists; runtime AI is disabled (D74).
export interface BriefingInput {
  readonly actor: string;
  readonly snapshot: string;
  readonly items: readonly WorkItem[];
  readonly evidence: readonly Evidence[];
}
export interface BriefingProvider {
  readonly kind: 'fake' | 'runtime';
  generate(input: BriefingInput): Promise<unknown>;
}
export interface BriefingQuota {
  consume(actor: string): boolean;
}
