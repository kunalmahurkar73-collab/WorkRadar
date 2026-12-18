import { describe, expect, it } from 'vitest';
import { SupabaseDemoActionStore, supabaseConfigFromEnv } from '../src/adapters/supabase/supabase-demo-action-store';
import { freshDemoState } from '../src/domain/demo-actions';

const config = { url: 'https://abcd1234.supabase.co', anonKey: 'public-anon-key' };
const ns = '3f2b8c1e-6c3a-4b8e-9d51-0a1b2c3d4e5f';
const recorder = (body: unknown, ok = true, status = 200) => {
  const calls: { url: string; headers: Record<string, string>; body: string }[] = [];
  const fetchImpl = async (url: string, init: { method: string; headers: Record<string, string>; body: string }) => { calls.push({ url, headers: init.headers, body: init.body }); return { ok, status, json: async () => body }; };
  return { calls, fetchImpl };
};

describe('Step 10 Supabase store (public key, RPC only)', () => {
  it('accepts only an https supabase.co project URL with a public key', () => {
    expect(supabaseConfigFromEnv({ NEXT_PUBLIC_SUPABASE_URL: 'https://abcd1234.supabase.co/', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'k' })).toEqual({ url: 'https://abcd1234.supabase.co', anonKey: 'k' });
    expect(supabaseConfigFromEnv({})).toBeNull();
    expect(supabaseConfigFromEnv({ NEXT_PUBLIC_SUPABASE_URL: 'http://abcd1234.supabase.co', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'k' })).toBeNull();
    expect(supabaseConfigFromEnv({ NEXT_PUBLIC_SUPABASE_URL: 'https://evil.example.com', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'k' })).toBeNull();
    expect(supabaseConfigFromEnv({ NEXT_PUBLIC_SUPABASE_URL: 'https://abcd1234.supabase.co', NEXT_PUBLIC_SUPABASE_ANON_KEY: ' ' })).toBeNull();
  });

  it('reads through demo_read with only the public key and namespace', async () => {
    const state = freshDemoState(1);
    const { calls, fetchImpl } = recorder(state);
    expect(await new SupabaseDemoActionStore(config, fetchImpl).read(ns)).toEqual(state);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://abcd1234.supabase.co/rest/v1/rpc/demo_read');
    expect(calls[0].headers.apikey).toBe('public-anon-key');
    expect(JSON.parse(calls[0].body)).toEqual({ p_namespace: ns });
  });

  it('commits through demo_cas and reports stale writes as false', async () => {
    const next = { ...freshDemoState(1), revision: 1 };
    const ok = recorder(true);
    expect(await new SupabaseDemoActionStore(config, ok.fetchImpl).compareAndSet(ns, 0, 0, next)).toBe(true);
    expect(JSON.parse(ok.calls[0].body)).toMatchObject({ p_namespace: ns, p_expected_revision: 0, p_expected_epoch: 0 });
    const stale = recorder(false);
    expect(await new SupabaseDemoActionStore(config, stale.fetchImpl).compareAndSet(ns, 0, 0, next)).toBe(false);
  });

  it('resets through demo_reset and surfaces outages as errors', async () => {
    const fresh = freshDemoState(2, 1);
    const r = recorder(fresh);
    expect(await new SupabaseDemoActionStore(config, r.fetchImpl).reset(ns)).toEqual(fresh);
    expect(r.calls[0].url.endsWith('/rpc/demo_reset')).toBe(true);
    const down = recorder({}, false, 503);
    await expect(new SupabaseDemoActionStore(config, down.fetchImpl).read(ns)).rejects.toThrow('status 503');
  });
});
