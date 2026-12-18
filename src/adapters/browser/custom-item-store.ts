import { MAX_CUSTOM_ITEMS, type CustomItemInput, type CustomItemRecord } from '../../domain/work-items/custom-item';
import type { CustomItemStore } from '../../application/ports/custom-item-store';
const key=(namespace:string)=>`workradar-items:${namespace}`;
export class BrowserCustomItemStore implements CustomItemStore {
  async list(namespace:string):Promise<readonly CustomItemRecord[]>{try{const parsed=JSON.parse(localStorage.getItem(key(namespace))??'[]');return Array.isArray(parsed)?parsed as CustomItemRecord[]:[];}catch{return [];}}
  async create(namespace:string,input:CustomItemInput):Promise<CustomItemRecord>{
    const current=[...await this.list(namespace)];
    if(current.length>=MAX_CUSTOM_ITEMS)throw new Error('Item limit reached');
    const next=Math.max(900,...current.map(row=>Number(row.id.slice(5))))+1;
    const record:CustomItemRecord={...input,title:input.title.trim(),blockerNote:input.blocked&&input.blockerNote?.trim()?input.blockerNote.trim():null,id:`DEMO-${next}`};
    localStorage.setItem(key(namespace),JSON.stringify([...current,record]));return record;
  }
  async clear(namespace:string):Promise<void>{localStorage.removeItem(key(namespace));}
}
