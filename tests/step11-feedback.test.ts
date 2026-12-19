import { describe, expect, it } from 'vitest';
import { validateFeedback, type FeedbackInput } from '../src/domain/feedback';
import { SupabaseFeedbackStore } from '../src/adapters/supabase/supabase-feedback-store';

const base: FeedbackInput = { kind: 'general', area: 'dashboard', rating: 4, comment: 'Easy to read, the blocked list was clear', actor: 'Jordan Taylor', device: 'mobile' };
describe('tester feedback (D81)', () => {
  it('accepts a rating, area and short comment', () => { expect(validateFeedback(base)).toBeNull(); expect(validateFeedback({ ...base, comment: null })).toBeNull(); });
  it('requires a rating for general feedback but not for thumbs', () => {
    expect(validateFeedback({ ...base, rating: null })).toBe('RATING');
    expect(validateFeedback({ ...base, rating: 6 })).toBe('RATING');
    expect(validateFeedback({ ...base, kind: 'answer_helpful', area: 'ask_radar', rating: null, comment: null })).toBeNull();
  });
  it('rejects links, email addresses, markup and over-long comments', () => {
    for (const comment of ['see https://x.y', 'visit www.example', 'mail me@x.com', 'read it at foo.com', '<script>', 'a'.repeat(301)]) expect(validateFeedback({ ...base, comment }), comment).toBe('COMMENT');
  });
  it('rejects an unknown area', () => { expect(validateFeedback({ ...base, area: 'secrets' as never })).toBe('AREA'); });
  it('Supabase store uses only the insert RPC with the public key and surfaces the abuse limit', async () => {
    const calls: { url: string; auth: string; body: string }[] = [];
    const ok = new SupabaseFeedbackStore({ url: 'https://abc.supabase.co', anonKey: 'sb_publishable_x' }, async (url, init) => { calls.push({ url, auth: init.headers.Authorization, body: init.body }); return { ok: true, status: 200, json: async () => true }; });
    expect(await ok.submit('11111111-1111-1111-1111-111111111111', base)).toBe('cloud');
    expect(calls[0].url).toBe('https://abc.supabase.co/rest/v1/rpc/demo_feedback_submit');
    expect(calls[0].auth).toBe('Bearer sb_publishable_x');
    expect(JSON.parse(calls[0].body)).toMatchObject({ p_kind: 'general', p_area: 'dashboard', p_rating: 4, p_device: 'mobile' });
    const limited = new SupabaseFeedbackStore({ url: 'https://abc.supabase.co', anonKey: 'k' }, async () => ({ ok: true, status: 200, json: async () => false }));
    await expect(limited.submit('n', base)).rejects.toThrow(/limit/);
  });
});
