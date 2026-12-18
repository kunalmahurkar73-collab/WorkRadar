import { PERSONAS, type Persona, type WorkItem } from './work-items/canonical';

export type ActionKind = 'assign'|'done'|'snooze';
export type DemoAction = {kind:'assign';owner:Persona}|{kind:'done'}|{kind:'snooze';until:string};
export interface LocalItemState {owner?:Persona;done?:boolean; snoozes?:Partial<Record<Persona,string>>}
export interface ActionRecord {operationId:string;kind:ActionKind|'undo';itemId:string;actor:Persona;before:LocalItemState;after:LocalItemState;revision:number;at:string;undoes?:string}
export interface DemoState {revision:number;epoch:number;lastActivity:number;items:Record<string,LocalItemState>;lastOperation:ActionRecord|null;history:readonly ActionRecord[]}
export const freshDemoState=(now:number,epoch=0):DemoState=>({revision:0,epoch,lastActivity:now,items:{},lastOperation:null,history:[]});
export type ActionResult={ok:true;state:DemoState}|{ok:false;code:'UNAVAILABLE'|'INELIGIBLE'|'INVALID'|'STALE'|'STORAGE_UNAVAILABLE'};
export function canAct(actor:string,item:WorkItem,kind:ActionKind):boolean {
  if(!PERSONAS.some(person=>person===actor))return false;
  const visible=actor==='Jordan Taylor'||item.owner===actor;
  if(!visible)return false;
  if(kind==='assign')return actor==='Jordan Taylor';
  if(kind==='done')return actor==='Jordan Taylor'||item.owner===actor;
  return true;
}
export function validateAction(actor:string,item:WorkItem,action:DemoAction,now:number):'INELIGIBLE'|'INVALID'|null {
  if(!canAct(actor,item,action.kind))return 'INELIGIBLE';
  if(action.kind==='assign'&&(!PERSONAS.includes(action.owner)||action.owner==='Jordan Taylor'))return 'INVALID';
  if(action.kind==='snooze'&&(!Number.isFinite(Date.parse(action.until))||Date.parse(action.until)<=now))return 'INVALID';
  return null;
}
export function applyAction(state:DemoState,actor:Persona,item:WorkItem,action:DemoAction,now:number,operationId:string):ActionResult {
  const error=validateAction(actor,item,action,now);if(error)return {ok:false,code:error};
  const before=state.items[item.id]??{};const after:LocalItemState={...before};
  if(action.kind==='assign')after.owner=action.owner;
  if(action.kind==='done')after.done=true;
  if(action.kind==='snooze')after.snoozes={...before.snoozes,[actor]:action.until};
  if(JSON.stringify(before)===JSON.stringify(after))return {ok:false,code:'INVALID'};
  const revision=state.revision+1;
  const record={operationId,kind:action.kind,itemId:item.id,actor,before,after,revision,at:new Date(now).toISOString()};
  return {ok:true,state:{...state,revision,lastActivity:now,items:{...state.items,[item.id]:after},lastOperation:record,history:[...state.history,record]}};
}
export function undoAction(state:DemoState,actor:Persona,operationId:string,now:number):ActionResult {
  const op=state.lastOperation;
  if(!op||op.operationId!==operationId||op.actor!==actor||op.revision!==state.revision)return {ok:false,code:'STALE'};
  const items={...state.items};if(Object.keys(op.before).length)items[op.itemId]=op.before;else delete items[op.itemId];
  const revision=state.revision+1;const record:ActionRecord={operationId:`undo:${operationId}`,kind:'undo',itemId:op.itemId,actor,before:op.after,after:op.before,revision,at:new Date(now).toISOString(),undoes:operationId};
  return {ok:true,state:{...state,revision,lastActivity:now,items,lastOperation:null,history:[...state.history,record]}};
}
export function visibleAfterActions(item:WorkItem,state:DemoState,actor:Persona,now:number):{owner:Persona;done:boolean;snoozed:boolean} {
  const local=state.items[item.id];return {owner:local?.owner??item.owner,done:!!local?.done,snoozed:!!local?.snoozes?.[actor]&&Date.parse(local.snoozes[actor]!)>now};
}
export function effectiveWorkItems(items:readonly WorkItem[],state:DemoState):readonly WorkItem[]{return items.map(item=>{const local=state.items[item.id];return local?.owner?{...item,owner:local.owner}:item;});}
export function personalSnoozedIds(state:DemoState,actor:Persona,now:number):ReadonlySet<string>{return new Set(Object.entries(state.items).filter(([,local])=>!!local.snoozes?.[actor]&&Date.parse(local.snoozes[actor]!)>now).map(([id])=>id));}
export function localDoneIds(state:DemoState):ReadonlySet<string>{return new Set(Object.entries(state.items).filter(([,local])=>!!local.done).map(([id])=>id));}
