import { describe, expect, it } from 'vitest';
import { CANONICAL_WORK_ITEMS, SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';
import { buildDemoReadModel } from '../src/application/demo-read-model';
import { answerQuestion, STARTER_QUESTIONS } from '../src/application/radar-assistant';

const ctxFor = (actor: string) => {
  const result = buildDemoReadModel(actor, CANONICAL_WORK_ITEMS, CANONICAL_PRIORITY_PROFILES, EVIDENCE_FIXTURES, SNAPSHOT_AT);
  if (!result.ok) throw new Error('unknown actor');
  return { actor, model: result.model, localDone: new Set<string>(), snoozed: new Set<string>() };
};
const manager = ctxFor('Jordan Taylor');
const ask = (q: string, ctx = manager) => answerQuestion(q, ctx);

describe('Simulated Radar assistant (grounded, scoped, honest)', () => {
  it('answers every starter question with grounded content and citations', () => {
    for (const q of STARTER_QUESTIONS) {
      const a = ask(q);
      expect(a.text.length).toBeGreaterThan(40);
      expect(a.text).not.toMatch(/can't answer that/);
    }
    expect(ask('What should I focus on today?').links.map(l => l.id)).toEqual(manager.model.focus.map(r => r.item.id));
  });

  it('is honest that it is simulated', () => {
    for (const q of ['Are you a real AI?', 'who are you', 'do you use AI']) expect(ask(q).text).toMatch(/simulated/i);
  });

  it('looks up items by ID and by topic, with owner, score and evidence', () => {
    const byId = ask('Tell me about DEMO-402');
    expect(byId.text).toContain('Checkout API');
    expect(byId.text).toContain('Kenji Sato');
    expect(byId.text).toMatch(/override/i);
    expect(byId.links[0].id).toBe('DEMO-402');
    expect(ask('what about the oauth token rotation').text).toContain('DEMO-398');
  });

  it('covers blockers, critical, deadlines, scoring, evidence, people, later activity, actions and summary', () => {
    expect(ask('Who is blocked and why?').text).toMatch(/Marcus Chen/);
    expect(ask('What is critical right now?').text).toMatch(/DEMO-402/);
    expect(ask('what is due soon').text).toMatch(/DEMO-402/);
    expect(ask('how is priority calculated').text).toMatch(/impact 25/);
    expect(ask('show me the evidence').text).toMatch(/PD-8841|GH-|ADO-|CONF-/);
    expect(ask('what is Devon working on').text).toContain('DEMO-374');
    expect(ask('what changed after 09:00').text).toMatch(/after the 09:00 snapshot/i);
    expect(ask('how does snooze work').text).toMatch(/personal/i);
    expect(ask('summarize my day').text).toMatch(/active item/);
  });

  it('never leaks other actors\' work to a contributor', () => {
    const maya = ctxFor('Maya Patel');
    const a = answerQuestion('Tell me about DEMO-402', maya);
    expect(a.text).toMatch(/can't see DEMO-402/);
    expect(a.text).not.toContain('Checkout');
    expect(a.text).not.toContain('Kenji');
    const b = answerQuestion('what is Kenji working on', maya);
    expect(b.text).not.toContain('DEMO-402');
    const c = answerQuestion('what should I focus on today', maya);
    expect(c.text).not.toMatch(/DEMO-402|DEMO-398|DEMO-374/);
    expect(answerQuestion('who is blocked', maya).text).not.toMatch(/Marcus/);
  });

  it('falls back politely with suggestions for unknown questions', () => {
    const a = ask('what is the weather in Paris');
    expect(a.text).toMatch(/simulated assistant/);
    expect(a.suggestions.length).toBeGreaterThan(0);
    expect(ask('').text.length).toBeGreaterThan(10);
  });

  it('does not invent exact times for date-only deadlines', () => {
    expect(ask('Tell me about DEMO-385').text).toMatch(/time not set/);
  });
  it('explains roles and where each piece of evidence was fetched from', () => {
    expect(ask('Who is who on the team?').text).toMatch(/Kenji Sato — Backend Engineer/);
    expect(ask('Tell me about Devon').text).toMatch(/Devon Brooks \(Data Engineer\)/);
    const maya = ctxFor('Maya Patel');
    expect(ask('what are the roles', maya).text).not.toMatch(/Kenji/);
    const src = ask('Where does this data come from?').text;
    expect(src).toMatch(/Slack/);
    expect(src).toMatch(/synthetic/);
    expect(ask('Show the evidence for DEMO-402').text).toMatch(/Slack · #release-train/);
  });
});
