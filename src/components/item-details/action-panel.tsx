'use client';
import { useState } from 'react';
import { useDemoActions } from '@/components/demo-action-provider';
import { useDemoView } from '@/components/app-shell';
import { Button } from '@/components/ui/primitives';
import { Dialog } from '@/components/ui/overlays';
import { CompletionBurst } from '@/components/ui/motion';
import { DELIVERY_OWNER_CANDIDATES,type Persona,type WorkItem } from '@/domain/work-items/canonical';
import { canAct,type ActionKind } from '@/domain/demo-actions';

export function ActionPanel({item}:{item:WorkItem}){
  const {actor}=useDemoView();const actions=useDemoActions();
  const [open,setOpen]=useState<ActionKind|null>(null);const [owner,setOwner]=useState<Persona>(item.owner);const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const [burst,setBurst]=useState(0);
  const [openedAt,setOpenedAt]=useState({revision:0,epoch:0});
  const show=(kind:ActionKind)=>{setOpenedAt({revision:actions.state.revision,epoch:actions.state.epoch});setOpen(kind);};
  const operate=async()=>{if(!open)return;setBusy(true);const result=await actions.perform(actor,item.id,open==='assign'?{kind:'assign',owner}:open==='done'?{kind:'done'}:{kind:'snooze',until:new Date(Date.now()+60*60*1000).toISOString()},openedAt.revision,openedAt.epoch);setBusy(false);setOpen(null);if(result.ok&&open==='done')setBurst(count=>count+1);setMessage(result.ok?`${open==='assign'?'Assignment':open==='done'?'Local Done':'Personal Snooze'} saved in this browser demo.`:`Action unavailable: ${result.code}. Refresh the demo view if another tab changed it.`);};
  const last=actions.state.lastOperation;
  return <section className="detail-actions" aria-label="Local demo actions"><h2>Local demo actions</h2><p>These actions change browser-local synthetic overlays only. They do not update an upstream source. Demo View is not authentication.</p>
    <p>Local Done: {actions.state.items[item.id]?.done?'yes':'no'} · Upstream detailed lifecycle status: {item.lifecycleStatus}.</p>
    {actions.state.items[item.id]?.snoozes?.[actor]&&<p>Personal Snooze until {new Date(actions.state.items[item.id].snoozes![actor]!).toLocaleString('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'short'})}.</p>}
    {!actions.ready?<p role="status">Loading local demo state…</p>:actions.error?<p role="alert">Browser storage is unavailable. Actions are disabled.</p>:<div className="row"><Button disabled={!canAct(actor,item,'assign')} onClick={()=>{setOwner(item.owner);show('assign');}}>Assign Owner</Button><Button disabled={!canAct(actor,item,'done')||actions.state.items[item.id]?.done} onClick={()=>show('done')}>Mark Done</Button><Button disabled={!canAct(actor,item,'snooze')} onClick={()=>show('snooze')}>Snooze for 1 hour</Button></div>}
    {message&&<p role="status" className="toast-in" key={message+burst}>{message}{burst>0&&message.startsWith('Local Done')&&<CompletionBurst key={burst}/>}</p>}
    {last?.itemId===item.id&&last.actor===actor&&<Button onClick={async()=>{const result=await actions.undo(actor,last.operationId);setMessage(result.ok?'Original local action undone.':`Undo unavailable: ${result.code}.`);}}>Undo last action on this item</Button>}
    <Dialog title={open==='assign'?'Assign Owner':open==='done'?'Mark Done':'Personal Snooze'} open={open!==null} onClose={()=>setOpen(null)}><div className="action-dialog-body">{open==='assign'&&<label>Fictional delivery owner<select value={owner} onChange={event=>setOwner(event.target.value as Persona)}>{DELIVERY_OWNER_CANDIDATES.map(person=><option key={person}>{person}</option>)}</select></label>}{open==='done'&&<p>Mark this item Done locally. Its upstream lifecycle status remains unchanged and unknown.</p>}{open==='snooze'&&<p>Hide this item from your ordinary feed for one hour. Critical escalation remains visible; other demo actors are unaffected.</p>}<Button variant="primary" disabled={busy} onClick={()=>void operate()}>Confirm local action</Button></div></Dialog>
  </section>;
}
