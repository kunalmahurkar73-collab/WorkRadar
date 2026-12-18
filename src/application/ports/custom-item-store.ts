import type { CustomItemInput, CustomItemRecord } from '../../domain/work-items/custom-item';
export interface CustomItemStore { list(namespace:string):Promise<readonly CustomItemRecord[]>; create(namespace:string,input:CustomItemInput):Promise<CustomItemRecord>; clear(namespace:string):Promise<void> }
