import type { FeedbackInput } from '../../domain/feedback';
export type FeedbackResult = 'cloud' | 'device';
export interface FeedbackStore { submit(namespace: string, input: FeedbackInput): Promise<FeedbackResult> }
