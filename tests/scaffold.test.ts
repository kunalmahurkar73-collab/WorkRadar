import { describe, expect, it } from 'vitest';
import { routes } from '../src/lib/routes';
import { runtimeAiEnabled } from '../src/lib/runtime-ai';
import { DEMO_INACTIVITY_MS, isExpired } from '../src/domain/demo-session';
describe('scaffold contracts', () => { it('defines stable routes', () => { expect(routes.dashboard).toBe('/'); expect(routes.workItem('a b')).toBe('/work-items/a%20b'); }); it('keeps runtime AI disabled', () => expect(runtimeAiEnabled).toBe(false)); it('expires after 24 hours of inactivity', () => { expect(isExpired(0, DEMO_INACTIVITY_MS - 1)).toBe(false); expect(isExpired(0, DEMO_INACTIVITY_MS)).toBe(true); }); });
