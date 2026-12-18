import { describe, expect, it } from 'vitest';
import { allowedOwners, customItemProfile, customItemToWorkItem, validateCustomItem, type CustomItemRecord } from '../src/domain/work-items/custom-item';
import { rankedPriorityFeed } from '../src/domain/priority/ranking';
import { CANONICAL_WORK_ITEMS, SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { SupabaseCustomItemStore } from '../src/adapters/supabase/supabase-custom-item-store';

const base = { title: 'Book venue for offsite', owner: 'Maya Patel', dueDate: '2026-12-17', impact: 100, blocked: true, blockerNote: 'Waiting on quote' } as const;
const record: CustomItemRecord = { ...base, id: 'DEMO-901' };

describe('user-added items (D79)', () => {
  it('validates title, owner, due date and notes', () => {
    expect(validateCustomItem(base, 'Jordan Taylor')).toBeNull();
    expect(validateCustomItem({ ...base, title: 'ab' }, 'Jordan Taylor')).toBe('TITLE');
    expect(validateCustomItem({ ...base, title: 'mail me@x.com' }, 'Jordan Taylor')).toBe('TITLE');
    expect(validateCustomItem({ ...base, title: 'see https://x.y' }, 'Jordan Taylor')).toBe('TITLE');
    expect(validateCustomItem({ ...base, dueDate: '2026-12-01' }, 'Jordan Taylor')).toBe('DUE');
    expect(validateCustomItem({ ...base, dueDate: 'nope' }, 'Jordan Taylor')).toBe('DUE');
    expect(validateCustomItem({ ...base, blockerNote: '<script>' }, 'Jordan Taylor')).toBe('NOTE');
  });
  it('contributors can only add items for themselves', () => {
    expect(allowedOwners('Maya Patel')).toEqual(['Maya Patel']);
    expect(validateCustomItem({ ...base, owner: 'Kenji Sato' }, 'Maya Patel')).toBe('OWNER');
    expect(allowedOwners('Jordan Taylor')).not.toContain('Jordan Taylor');
  });
  it('is ranked by the same deterministic scoring and stays scoped to the owner', () => {
    const items = [...CANONICAL_WORK_ITEMS, customItemToWorkItem(record)];
    const profiles = { ...CANONICAL_PRIORITY_PROFILES, [record.id]: customItemProfile(record) };
    const manager = rankedPriorityFeed('Jordan Taylor', items, profiles, SNAPSHOT_AT);
    expect(manager.ok && manager.value.some(row => row.item.id === 'DEMO-901')).toBe(true);
    const other = rankedPriorityFeed('Kenji Sato', items, profiles, SNAPSHOT_AT);
    expect(other.ok && other.value.some(row => row.item.id === 'DEMO-901')).toBe(false);
    const own = rankedPriorityFeed('Maya Patel', items, profiles, SNAPSHOT_AT);
    expect(own.ok && own.value.some(row => row.item.id === 'DEMO-901')).toBe(true);
  });
  it('unknown impact leaves the score as a range, never invented', () => {
    const profile = customItemProfile({ ...record, impact: null, blocked: false, blockerNote: null });
    expect(profile.factors.impact.kind).toBe('unknown');
    expect(profile.factors.blocker.kind).toBe('absent');
  });
  it('Supabase store calls only the two demo_item RPCs with the public key', async () => {
    const calls: { url: string; auth: string; body: string }[] = [];
    const store = new SupabaseCustomItemStore({ url: 'https://abc.supabase.co', anonKey: 'sb_publishable_x' }, async (url, init) => { calls.push({ url, auth: init.headers.Authorization, body: init.body }); return { ok: true, status: 200, json: async () => [] }; });
    await store.list('11111111-1111-1111-1111-111111111111');
    await store.create('11111111-1111-1111-1111-111111111111', base);
    expect(calls.map(call => call.url)).toEqual(['https://abc.supabase.co/rest/v1/rpc/demo_item_list', 'https://abc.supabase.co/rest/v1/rpc/demo_item_create']);
    expect(calls.every(call => call.auth === 'Bearer sb_publishable_x')).toBe(true);
    expect(JSON.parse(calls[1].body)).toMatchObject({ p_title: 'Book venue for offsite', p_owner: 'Maya Patel', p_due: '2026-12-17', p_impact: 100, p_blocked: true });
  });
});
