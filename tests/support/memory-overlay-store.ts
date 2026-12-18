import type { DemoOverlay, DemoOverlayStore } from '../../src/application/ports/demo-overlay-store';
export class MemoryOverlayStore implements DemoOverlayStore {
  private readonly values = new Map<string, DemoOverlay>();
  private key(namespace: string, recordId: string): string { return `${namespace}:${recordId}`; }
  async read(namespace: string, recordId: string): Promise<DemoOverlay | null> { return this.values.get(this.key(namespace, recordId)) ?? null; }
  async compareAndSet(expectedRevision: number, next: DemoOverlay): Promise<boolean> { const key = this.key(next.namespace, next.recordId); const current = this.values.get(key); if ((current?.revision ?? 0) !== expectedRevision || next.revision !== expectedRevision + 1) return false; this.values.set(key, next); return true; }
  async clear(namespace: string): Promise<void> { for (const key of this.values.keys()) if (key.startsWith(`${namespace}:`)) this.values.delete(key); }
}
