import type { DemoState } from '../../domain/demo-actions';
import type { DemoActionStore } from '../../application/ports/demo-overlay-store';

// Step 10 (D78): Supabase-backed store using only the public (anon) key and the three demo_* RPC functions.
// The secret/service key must never be used here. Tables are not accessible with the public key.
export interface SupabaseConfig { readonly url: string; readonly anonKey: string }
type FetchLike = (input: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

export function supabaseConfigFromEnv(env: { NEXT_PUBLIC_SUPABASE_URL?: string; NEXT_PUBLIC_SUPABASE_ANON_KEY?: string }): SupabaseConfig | null {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) return null;
  return { url, anonKey };
}

export class SupabaseDemoActionStore implements DemoActionStore {
  constructor(private readonly config: SupabaseConfig, private readonly fetchImpl: FetchLike = (input, init) => fetch(input, init)) {}

  private async rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
    const response = await this.fetchImpl(`${this.config.url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: this.config.anonKey, Authorization: `Bearer ${this.config.anonKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    if (!response.ok) throw new Error(`Supabase RPC ${name} failed with status ${response.status}`);
    return (await response.json()) as T;
  }

  read(namespace: string): Promise<DemoState> { return this.rpc<DemoState>('demo_read', { p_namespace: namespace }); }

  async compareAndSet(namespace: string, expectedRevision: number, expectedEpoch: number, next: DemoState): Promise<boolean> {
    return (await this.rpc<boolean>('demo_cas', { p_namespace: namespace, p_expected_revision: expectedRevision, p_expected_epoch: expectedEpoch, p_next: next })) === true;
  }

  reset(namespace: string): Promise<DemoState> { return this.rpc<DemoState>('demo_reset', { p_namespace: namespace }); }
}
