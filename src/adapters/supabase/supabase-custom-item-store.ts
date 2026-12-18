import type { CustomItemInput, CustomItemRecord } from '../../domain/work-items/custom-item';
import type { CustomItemStore } from '../../application/ports/custom-item-store';
import type { SupabaseConfig } from './supabase-demo-action-store';

// D79: public (anon) key + the two demo_item_* RPC functions only. Reset Demo clears items through demo_reset.
type FetchLike = (input: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;
export class SupabaseCustomItemStore implements CustomItemStore {
  constructor(private readonly config: SupabaseConfig, private readonly fetchImpl: FetchLike = (input, init) => fetch(input, init)) {}
  private async rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
    const response = await this.fetchImpl(`${this.config.url}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: this.config.anonKey, Authorization: `Bearer ${this.config.anonKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
    if (!response.ok) throw new Error(`Supabase RPC ${name} failed with status ${response.status}`);
    return (await response.json()) as T;
  }
  list(namespace: string): Promise<readonly CustomItemRecord[]> { return this.rpc<CustomItemRecord[]>('demo_item_list', { p_namespace: namespace }); }
  create(namespace: string, input: CustomItemInput): Promise<CustomItemRecord> {
    return this.rpc<CustomItemRecord>('demo_item_create', { p_namespace: namespace, p_title: input.title.trim(), p_owner: input.owner, p_due: input.dueDate, p_impact: input.impact, p_blocked: input.blocked, p_note: input.blocked ? (input.blockerNote?.trim() ?? '') : '' });
  }
  async clear(): Promise<void> { /* cleared by demo_reset */ }
}
