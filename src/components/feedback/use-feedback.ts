'use client';
import { useCallback, useMemo } from 'react';
import { demoNamespace } from '@/adapters/browser/demo-action-store';
import { BrowserFeedbackStore } from '@/adapters/browser/feedback-store';
import { SupabaseFeedbackStore } from '@/adapters/supabase/supabase-feedback-store';
import { supabaseConfigFromEnv } from '@/adapters/supabase/supabase-demo-action-store';
import { validateFeedback, type FeedbackInput } from '@/domain/feedback';
import type { FeedbackResult, FeedbackStore } from '@/application/ports/feedback-store';

export type SendFeedback = (input: Omit<FeedbackInput, 'device'>) => Promise<{ ok: true; where: FeedbackResult } | { ok: false }>;
export function useFeedback(): SendFeedback {
  const store = useMemo<FeedbackStore>(() => {
    const config = supabaseConfigFromEnv({ NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY });
    return config ? new SupabaseFeedbackStore(config) : new BrowserFeedbackStore();
  }, []);
  return useCallback<SendFeedback>(async partial => {
    const input: FeedbackInput = { ...partial, device: window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop' };
    if (validateFeedback(input)) return { ok: false };
    try { return { ok: true, where: await store.submit(demoNamespace(), input) }; }
    catch {
      try { return { ok: true, where: await new BrowserFeedbackStore().submit(demoNamespace(), input) }; } catch { return { ok: false }; }
    }
  }, [store]);
}
