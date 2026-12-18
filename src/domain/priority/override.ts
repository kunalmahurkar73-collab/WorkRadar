import type { Source } from '../sources/evidence';
export interface IncidentVerification {
  source:Source; incidentReference:string; linkedWorkItemId:string; severity:'critical'|'noncritical'|'unknown';
  verifiedAt:string|null; resolvedAt?:string|null; withdrawnAt?:string|null; expiresAt?:string|null;
  linkConfirmed:boolean;
}
export type OverrideDecision = {kind:'valid'; expiresAt:string} | {kind:'revalidation';reason:string};
const DAY=86_400_000;
function explicitTime(value:string):number { const at=Date.parse(value); if(!Number.isFinite(at)||!/(Z|[+-]\d{2}:\d{2})$/.test(value)) throw new Error('Explicit timestamp timezone required'); return at; }
export function evaluateIncidentOverride(verification:IncidentVerification|null,itemId:string,cutoff:string):OverrideDecision {
  const at=explicitTime(cutoff);
  if(!verification) return {kind:'revalidation',reason:'No authoritative incident evidence'};
  if(!verification.incidentReference.trim()) return {kind:'revalidation',reason:'Incident reference missing'};
  if(verification.source!=='PagerDuty') return {kind:'revalidation',reason:'Incident severity source is not authoritative'};
  if(!verification.linkConfirmed||verification.linkedWorkItemId!==itemId) return {kind:'revalidation',reason:'Work item link unconfirmed'};
  if(verification.severity!=='critical') return {kind:'revalidation',reason:'Critical severity unverified'};
  if(!verification.verifiedAt) return {kind:'revalidation',reason:'Verification time unknown'};
  const verified=explicitTime(verification.verifiedAt);
  if(verified>at) return {kind:'revalidation',reason:'Verification occurs after snapshot'};
  for(const field of ['resolvedAt','withdrawnAt'] as const) {
    const value=verification[field]; if(value && explicitTime(value)<=at) return {kind:'revalidation',reason:`Incident ${field==='resolvedAt'?'resolved':'withdrawn'}`};
  }
  const expiry=Math.min(verified+DAY,verification.expiresAt?explicitTime(verification.expiresAt):Infinity);
  if(at>=expiry) return {kind:'revalidation',reason:'Incident verification expired'};
  return {kind:'valid',expiresAt:new Date(expiry).toISOString()};
}
// D71 is an owner-approved fixed historical fact, not a reusable upstream verification timestamp.
export function historicalCanonicalOverride(itemId:string,cutoff:string,attested:boolean):boolean {
  return attested && itemId==='DEMO-402' && cutoff==='2026-12-16T17:00:00.000Z';
}
