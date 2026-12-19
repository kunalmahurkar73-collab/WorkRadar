// D81: tester feedback is rating + area + short comment only. No personal data, links or emails are accepted.
export const FEEDBACK_AREAS = [
  { value: 'dashboard', label: 'Dashboard' }, { value: 'priority_feed', label: 'Priority Feed' }, { value: 'item_details', label: 'Item details' },
  { value: 'search', label: 'Search' }, { value: 'ask_radar', label: 'Ask Radar' }, { value: 'add_item', label: 'Add work item' },
  { value: 'people_menu', label: 'Switching people' }, { value: 'other', label: 'Something else' },
] as const;
export type FeedbackArea = (typeof FEEDBACK_AREAS)[number]['value'];
export type FeedbackKind = 'answer_helpful' | 'answer_unhelpful' | 'general';
export interface FeedbackInput { kind: FeedbackKind; area: FeedbackArea; rating: number | null; comment: string | null; actor: string | null; device: 'mobile' | 'desktop' }
export type FeedbackError = 'RATING' | 'COMMENT' | 'AREA';
const COMMENT_CHARS = /^[A-Za-z0-9 .,'&:/#()_?!"%+-]*$/;
const LINKISH = /(https?:|www\.|[a-z0-9-]+\.(com|net|org|io|co|dev|app)\b)/i;
export const COMMENT_MAX = 300;
export function validateFeedback(input: FeedbackInput): FeedbackError | null {
  if (!FEEDBACK_AREAS.some(area => area.value === input.area)) return 'AREA';
  if (input.kind === 'general' && !(Number.isInteger(input.rating) && (input.rating as number) >= 1 && (input.rating as number) <= 5)) return 'RATING';
  const comment = input.comment?.trim() ?? '';
  if (comment.length > COMMENT_MAX || !COMMENT_CHARS.test(comment) || LINKISH.test(comment)) return 'COMMENT';
  return null;
}
export const FEEDBACK_ERROR_TEXT: Readonly<Record<FeedbackError, string>> = {
  RATING: 'Please choose a rating from 1 to 5.',
  COMMENT: 'Comments can be up to 300 characters: letters, numbers and basic punctuation only. Please leave out links, email addresses and real names or company data.',
  AREA: 'Please choose what your feedback is about.',
};
