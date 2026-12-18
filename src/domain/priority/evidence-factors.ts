import type { FactorInput, Proof } from './factors';

export interface BlockerSignal {
  direction:'incoming'|'outgoing'|'possible-risk'; confirmed:boolean;
  severity:'minor'|'partial'|'critical-path'|'delivery-stopped'|null;
  durationMinutes?:number|null; proof:Proof;
}
export function blockerFactor(signal:BlockerSignal|null,explicitNoBlocker?:Proof):FactorInput {
  if(explicitNoBlocker) return {kind:'absent',proof:explicitNoBlocker};
  if(!signal || !signal.confirmed || signal.direction!=='incoming' || signal.severity===null) return {kind:'unknown'};
  const bands={minor:25,partial:50,'critical-path':75,'delivery-stopped':100} as const;
  return {kind:'verified',value:bands[signal.severity],proof:signal.proof};
}
export interface EscalationSignal {
  kind:'none'|'signoff-request'|'manager'|'critical'; active:boolean;
  confirmedAt:string|null; resolvedAt?:string|null; expiresAt?:string|null; proof:Proof; resolutionProof?:Proof;
}
export function escalationFactor(signal:EscalationSignal|null,reference:string):FactorInput {
  if(!signal) return {kind:'unknown'};
  if(signal.kind==='none') return {kind:'absent',proof:signal.proof};
  if(signal.kind==='signoff-request') return {kind:'unknown'};
  const at=Date.parse(reference);
  if(!Number.isFinite(at)) return {kind:'invalid',reason:'Invalid reference time'};
  if(signal.resolvedAt) {
    const resolved=Date.parse(signal.resolvedAt);
    if(!Number.isFinite(resolved)) return {kind:'invalid',reason:'Invalid resolution timestamp'};
    if(resolved<=at) return signal.resolutionProof?{kind:'absent',proof:signal.resolutionProof}:{kind:'unknown'};
  }
  if(!signal.active||!signal.confirmedAt) return {kind:'unknown'};
  const confirmed=Date.parse(signal.confirmedAt);
  if(!Number.isFinite(confirmed)||confirmed>at) return {kind:'invalid',reason:'Invalid escalation chronology'};
  const expiry=Math.min(confirmed+86_400_000,signal.expiresAt?Date.parse(signal.expiresAt):Infinity);
  if(!Number.isFinite(expiry)||at>=expiry) return {kind:'unknown'};
  return {kind:'verified',value:signal.kind==='critical'?100:50,proof:signal.proof};
}
