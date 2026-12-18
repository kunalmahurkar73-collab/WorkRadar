import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
describe('architecture checker', () => {
  it('accepts current source', () => expect(() => execFileSync('node', ['scripts/check-architecture.mjs'])).not.toThrow());
  it('detects a prohibited adapter import in an isolated fixture', () => expect(execFileSync('node', ['scripts/check-architecture.mjs', '--negative-fixture'], { encoding: 'utf8' })).toContain('Prohibited import detected'));
});
