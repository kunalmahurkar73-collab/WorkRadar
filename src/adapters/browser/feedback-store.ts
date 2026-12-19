import type { FeedbackInput } from '../../domain/feedback';
import type { FeedbackResult, FeedbackStore } from '../../application/ports/feedback-store';
export class BrowserFeedbackStore implements FeedbackStore {
  async submit(namespace: string, input: FeedbackInput): Promise<FeedbackResult> {
    const key = 'workradar-feedback';
    let rows: unknown[] = [];
    try { const parsed = JSON.parse(localStorage.getItem(key) ?? '[]'); if (Array.isArray(parsed)) rows = parsed; } catch { rows = []; }
    rows.push({ ...input, namespace, at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(rows.slice(-50)));
    return 'device';
  }
}
