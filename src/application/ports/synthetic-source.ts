import type { Evidence, EvidenceResult, Source } from '@/domain/sources/evidence';
export interface SyntheticSourceAdapter {
  readonly source: Source;
  read(input?: unknown, previous?: readonly Evidence[]): EvidenceResult;
}
