import type { WorkItem, Priority } from './canonical';
export const isActive = (item: WorkItem): boolean => item.activity === 'active';
export function categoryCounts(items: readonly WorkItem[]): Record<Priority, number> {
  return items.reduce<Record<Priority,number>>((counts,item) => { counts[item.priority]++; return counts; }, {Critical:0,High:0,Medium:0,Low:0});
}
export const activeCount = (items: readonly WorkItem[]) => items.filter(isActive).length;
export const immediateAttentionCount = (items: readonly WorkItem[]) => items.filter(item => isActive(item) && item.priority === 'Critical').length;
export const blockedTeammateCount = (items: readonly WorkItem[]) => new Set(items.filter(item => isActive(item) && item.blocker.confirmed).map(item => item.owner)).size;
export function dueTodayCount(items: readonly WorkItem[], localDate: string): number {
  return items.filter(item => item.deadline.precision === 'date' ? item.deadline.date === localDate : new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(item.deadline.at)) === localDate).length;
}
// Ranking belongs to Step 5A.4. The caller must supply an approved order.
export function focusToday(items: readonly WorkItem[], approvedRankedIds: readonly string[]): readonly WorkItem[] {
  const eligible = new Map(items.filter(isActive).map(item => [item.id,item]));
  return approvedRankedIds.flatMap(id => { const item = eligible.get(id as WorkItem['id']); if (!item) return []; eligible.delete(id as WorkItem['id']); return [item]; }).slice(0,4);
}
