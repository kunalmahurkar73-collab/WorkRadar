export type DemoOverlay = Readonly<{ namespace: string; actorId: string; recordId: string; revision: number; operationId: string; updatedAt: string }>;
export interface DemoOverlayStore { read(namespace: string, recordId: string): Promise<DemoOverlay | null>; compareAndSet(expectedRevision: number, next: DemoOverlay): Promise<boolean>; clear(namespace: string): Promise<void>; }
import type { DemoState } from '../../domain/demo-actions';
export interface DemoActionStore {read(namespace:string,now?:number):Promise<DemoState>;compareAndSet(namespace:string,expectedRevision:number,expectedEpoch:number,next:DemoState,now?:number):Promise<boolean>;reset(namespace:string,now?:number):Promise<DemoState>}
