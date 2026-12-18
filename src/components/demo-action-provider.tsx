'use client';
import { createContext,useCallback,useContext,useEffect,useMemo,useState,type ReactNode } from 'react';
import { BrowserDemoActionStore,demoNamespace } from '@/adapters/browser/demo-action-store';
import { SupabaseDemoActionStore,supabaseConfigFromEnv } from '@/adapters/supabase/supabase-demo-action-store';
import { applyAction,effectiveWorkItems,freshDemoState,undoAction,type ActionResult,type DemoAction,type DemoState } from '@/domain/demo-actions';
import { CANONICAL_WORK_ITEMS,type Persona,type WorkItem } from '@/domain/work-items/canonical';
import { itemForActor } from '@/domain/work-items/scope';
import type { DemoActionStore } from '@/application/ports/demo-overlay-store';

interface ActionsContext {ready:boolean;error:boolean;state:DemoState;items:readonly WorkItem[];now:number;perform:(actor:Persona,itemId:string,action:DemoAction,expectedRevision:number,expectedEpoch:number)=>Promise<ActionResult>;undo:(actor:Persona,operationId:string)=>Promise<ActionResult>;reset:()=>Promise<boolean>}
const Context=createContext<ActionsContext|null>(null);
export function useDemoActions():ActionsContext {const value=useContext(Context);if(!value)throw new Error('Demo actions provider missing');return value;}
export function DemoActionProvider({children}:{children:ReactNode}){
  const [state,setState]=useState<DemoState>(()=>freshDemoState(0));const [ready,setReady]=useState(false);const [error,setError]=useState(false);
  const [now,setNow]=useState(0);useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),30_000);return()=>clearInterval(timer);},[]);
  const store=useMemo<DemoActionStore>(()=>{const config=supabaseConfigFromEnv({NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY});return config?new SupabaseDemoActionStore(config):new BrowserDemoActionStore();},[]);
  const [namespace,setNamespace]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>{try{setNamespace(demoNamespace());}catch{setError(true);setReady(true);}},0);return()=>clearTimeout(timer);},[]);
  useEffect(()=>{if(!namespace)return;let active=true;const channel=new BroadcastChannel(`workradar-demo:${namespace}`);const load=async()=>{try{const next=await store.read(namespace);if(active){setState(next);setNow(Date.now());setReady(true);setError(false);}}catch{if(active){setError(true);setReady(true);}}};channel.onmessage=()=>{void load();};const timer=setInterval(()=>void load(),30_000);void load();return()=>{active=false;clearInterval(timer);channel.close();};},[namespace,store]);
  const publish=useCallback(()=>{if(namespace){const channel=new BroadcastChannel(`workradar-demo:${namespace}`);channel.postMessage('changed');channel.close();}},[namespace]);
  const perform=useCallback(async(actor:Persona,itemId:string,action:DemoAction,expectedRevision:number,expectedEpoch:number):Promise<ActionResult>=>{if(!namespace||error)return {ok:false,code:'STORAGE_UNAVAILABLE'};try{const current=await store.read(namespace);if(current.revision!==expectedRevision||current.epoch!==expectedEpoch){setState(current);return {ok:false,code:'STALE'};}const item=itemForActor(actor,itemId,effectiveWorkItems(CANONICAL_WORK_ITEMS,current));if(!item.ok){setState(current);return {ok:false,code:'UNAVAILABLE'};}const now=Date.now();const result=applyAction(current,actor,item.value,action,now,crypto.randomUUID());if(!result.ok)return result;const committed=await store.compareAndSet(namespace,current.revision,current.epoch,result.state,now);if(!committed){setState(await store.read(namespace));return {ok:false,code:'STALE'};}setState(result.state);publish();return result;}catch{setError(true);return {ok:false,code:'STORAGE_UNAVAILABLE'};}},[namespace,error,store,publish]);
  const undo=useCallback(async(actor:Persona,operationId:string):Promise<ActionResult>=>{if(!namespace||error)return {ok:false,code:'STORAGE_UNAVAILABLE'};try{const current=await store.read(namespace);const now=Date.now();const result=undoAction(current,actor,operationId,now);if(!result.ok)return result;const committed=await store.compareAndSet(namespace,current.revision,current.epoch,result.state,now);if(!committed){setState(await store.read(namespace));return {ok:false,code:'STALE'};}setState(result.state);publish();return result;}catch{setError(true);return {ok:false,code:'STORAGE_UNAVAILABLE'};}},[namespace,error,store,publish]);
  const reset=useCallback(async()=>{if(!namespace||error)return false;try{setState(await store.reset(namespace));publish();return true;}catch{setError(true);return false;}},[namespace,error,store,publish]);
  const items=useMemo(()=>effectiveWorkItems(CANONICAL_WORK_ITEMS,state),[state]);
  return <Context.Provider value={{ready,error,state,items,now,perform,undo,reset}}>{children}</Context.Provider>;
}
