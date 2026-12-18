export const DEMO_INACTIVITY_MS = 24 * 60 * 60 * 1000;
export function isExpired(lastActivityMs: number, nowMs: number): boolean { return nowMs - lastActivityMs >= DEMO_INACTIVITY_MS; }
