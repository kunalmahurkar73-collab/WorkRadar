import type { FeedbackInput } from '../../domain/feedback';
import type { FeedbackResult, FeedbackStore } from '../../application/ports/feedback-store';
import type { SupabaseConfig } from './supabase-demo-action-store';

// D81: insert-only RPC with the public (anon) key. Feedback cannot be read back with this key.
type FetchLike = (input: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;
export class SupabaseFeedbackStore implements FeedbackStore {
  constructor(private readonly config: SupabaseConfig, private readonly fetchImpl: FetchLike = (input, init) => fetch(input, init)) {}
  async submit(namespace: string, input: FeedbackInput): Promise<FeedbackResult> {
    const response = await this.fetchImpl(`${this.config.url}/rest/v1/rpc/demo_feedback_submit`, {
      method: 'POST',
      headers: { apikey: this.config.anonKey, Authorization: `Bearer ${this.config.anonKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_namespace: namespace, p_kind: input.kind, p_area: input.area, p_rating: input.rating, p_comment: input.comment?.trim() ?? '', p_actor: input.actor, p_device: input.device }),
    });
    if (!response.ok) throw new Error(`Supabase feedback failed with status ${response.status}`);
    if ((await response.json()) !== true) throw new Error('Feedback limit reached');
    return 'cloud';
  }
}
