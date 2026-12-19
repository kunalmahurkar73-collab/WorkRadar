'use client';
import { createContext,useCallback,useContext,useEffect,useMemo,useRef,useState,type ReactNode } from 'react';
import { BrowserDemoActionStore,demoNamespace } from '@/adapters/browser/demo-action-store';
import { SupabaseDemoActionStore,supabaseConfigFromEnv } from '@/adapters/supabase/supabase-demo-action-store';
import { applyAction,effectiveWorkItems,freshDemoState,undoAction,type ActionResult,type DemoAction,type DemoState } from '@/domain/demo-actions';
import { CANONICAL_WORK_ITEMS,type Persona,type WorkItem } from '@/domain/work-items/canonical';
import { itemForActor } from '@/domain/work-items/scope';
import type { DemoActionStore } from '@/application/ports/demo-overlay-store';
import type { CustomItemStore } from '@/application/ports/custom-item-store';
import { BrowserCustomItemStore } from '@/adapters/browser/custom-item-store';
import { SupabaseCustomItemStore } from '@/adapters/supabase/supabase-custom-item-store';
import { CANONICAL_PRIORITY_PROFILES } from '@/domain/priority/canonical-profile';
import type { PriorityProfile } from '@/domain/priority/ranking';
import { customItemProfile,customItemToWorkItem,validateCustomItem,type CustomItemInput,type CustomItemRecord } from '@/domain/work-items/custom-item';

export type CreateItemResult={ok:true;item:CustomItemRecord}|{ok:false;code:'INVALID'|'LIMIT'|'STORAGE_UNAVAILABLE'};

interface ActionsContext {storage:'supabase'|'browser';ready:boolean;error:boolean;state:DemoState;items:readonly WorkItem[];profiles:Readonly<Record<string,PriorityProfile>>;customItems:readonly CustomItemRecord[];createItem:(actor:Persona,input:CustomItemInput)=>Promise<CreateItemResult>;now:number;perform:(actor:Persona,itemId:string,action:DemoAction,expectedRevision:number,expectedEpoch:number)=>Promise<ActionResult>;undo:(actor:Persona,operationId:string)=>Promise<ActionResult>;reset:()=>Promise<boolean>}
const Context=createContext<ActionsContext|null>(null);
export function useDemoActions():ActionsContext {const value=useContext(Context);if(!value)throw new Error('Demo actions provider missing');return value;}
export function DemoActionProvider({children}:{children:ReactNode}){
  const [state,setState]=useState<DemoState>(()=>freshDemoState(0));const [ready,setReady]=useState(false);const [error,setError]=useState(false);
  const [now,setNow]=useState(0);useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),30_000);return()=>clearInterval(timer);},[]);
  const store=useMemo<DemoActionStore>(()=>{const config=supabaseConfigFromEnv({NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY});return config?new SupabaseDemoActionStore(config):new BrowserDemoActionStore();},[]);
  const storage=useMemo<'supabase'|'browser'>(()=>supabaseConfigFromEnv({NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY})?'supabase':'browser',[]);
  const customStore=useMemo<CustomItemStore>(()=>{const config=supabaseConfigFromEnv({NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY});return config?new SupabaseCustomItemStore(config):new BrowserCustomItemStore();},[]);
  const [customItems,setCustomItems]=useState<readonly CustomItemRecord[]>([]);
  const baseItems=useMemo(()=>[...CANONICAL_WORK_ITEMS,...customItems.map(customItemToWorkItem)],[customItems]);
  const baseRef=useRef<readonly WorkItem[]>(baseItems);useEffect(()=>{baseRef.current=baseItems;},[baseItems]);
  const [namespace,setNamespace]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>{try{setNamespace(demoNamespace());}catch{setError(true);setReady(true);}},0);return()=>clearTimeout(timer);},[]);
  useEffect(()=>{if(!namespace)return;let active=true;const channel=new BroadcastChannel(`workradar-demo:${namespace}`);const load=async()=>{try{const next=await store.read(namespace);let rows:readonly CustomItemRecord[]=[];try{rows=await customStore.list(namespace);}catch{rows=[];}if(active){setCustomItems(rows);setState(next);setNow(Date.now());setReady(true);setError(false);}}catch{if(active){setError(true);setReady(true);}}};channel.onmessage=()=>{void load();};const timer=setInterval(()=>void load(),30_000);void load();return()=>{active=false;clearInterval(timer);channel.close();};},[namespace,store,customStore]);
  const publish=useCallback(()=>{if(namespace){const channel=new BroadcastChannel(`workradar-demo:${namespace}`);channel.postMessage('changed');channel.close();}},[namespace]);
  const perform=useCallback(async(actor:Persona,itemId:string,action:DemoAction,expectedRevision:number,expectedEpoch:number):Promise<ActionResult>=>{if(!namespace||error)return {ok:false,code:'STORAGE_UNAVAILABLE'};try{const current=await store.read(namespace);if(current.revision!==expectedRevision||current.epoch!==expectedEpoch){setState(current);return {ok:false,code:'STALE'};}const item=itemForActor(actor,itemId,effectiveWorkItems(baseRef.current,current));if(!item.ok){setState(current);return {ok:false,code:'UNAVAILABLE'};}const now=Date.now();const result=applyAction(current,actor,item.value,action,now,crypto.randomUUID());if(!result.ok)return result;const committed=await store.compareAndSet(namespace,current.revision,current.epoch,result.state,now);if(!committed){setState(await store.read(namespace));return {ok:false,code:'STALE'};}setState(result.state);publish();return result;}catch{setError(true);return {ok:false,code:'STORAGE_UNAVAILABLE'};}},[namespace,error,store,publish]);
  const undo=useCallback(async(actor:Persona,operationId:string):Promise<ActionResult>=>{if(!namespace||error)return {ok:false,code:'STORAGE_UNAVAILABLE'};try{const current=await store.read(namespace);const now=Date.now();const result=undoAction(current,actor,operationId,now);if(!result.ok)return result;const committed=await store.compareAndSet(namespace,current.revision,current.epoch,result.state,now);if(!committed){setState(await store.read(namespace));return {ok:false,code:'STALE'};}setState(result.state);publish();return result;}catch{setError(true);return {ok:false,code:'STORAGE_UNAVAILABLE'};}},[namespace,error,store,publish]);
  const createItem=useCallback(async(actor:Persona,input:CustomItemInput):Promise<CreateItemResult>=>{if(!namespace||error)return {ok:false,code:'STORAGE_UNAVAILABLE'};if(validateCustomItem(input,actor))return {ok:false,code:'INVALID'};if(baseRef.current.length-CANONICAL_WORK_ITEMS.length>=20)return {ok:false,code:'LIMIT'};try{const item=await customStore.create(namespace,input);setCustomItems(current=>[...current.filter(row=>row.id!==item.id),item]);publish();return {ok:true,item};}catch{return {ok:false,code:'STORAGE_UNAVAILABLE'};}},[namespace,error,customStore,publish]);
  const reset=useCallback(async()=>{if(!namespace||error)return false;try{setState(await store.reset(namespace));await customStore.clear(namespace);setCustomItems([]);publish();return true;}catch{setError(true);return false;}},[namespace,error,store,customStore,publish]);
  const items=useMemo(()=>effectiveWorkItems(baseItems,state),[baseItems,state]);
  const profiles=useMemo<Readonly<Record<string,PriorityProfile>>>(()=>({...CANONICAL_PRIORITY_PROFILES,...Object.fromEntries(customItems.map(row=>[row.id,customItemProfile(row)]))}),[customItems]);
  return <Context.Provider value={{storage,ready,error,state,items,profiles,customItems,createItem,now,perform,undo,reset}}>{children}</Context.Provider>;
}
