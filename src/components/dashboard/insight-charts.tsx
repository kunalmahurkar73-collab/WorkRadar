import { PERSONAS, PERSONA_ROLES } from '@/domain/work-items/canonical';
import type { DemoReadModel } from '@/application/demo-read-model';

// Pure SVG/CSS charts: no chart library, no network. Each chart has a text equivalent for screen readers.
const MIX = [
  { key: 'Critical', color: '#E5384F' },
  { key: 'High', color: '#F08A24' },
  { key: 'Medium', color: '#C9A100' },
  { key: 'Low', color: '#2F8FD8' },
  { key: 'Uncertain', color: '#7A5CFF' },
] as const;

function mixCounts(model: DemoReadModel) {
  const counts: Record<string, number> = { Critical: 0, High: 0, Medium: 0, Low: 0, Uncertain: 0 };
  for (const row of model.ranked) {
    if (row.priority.kind === 'override') counts.Critical++;
    else counts[row.priority.score.confirmedCategory ?? 'Uncertain']++;
  }
  return MIX.map(entry => ({ ...entry, value: counts[entry.key] }));
}

function Donut({ data }: { data: readonly { key: string; color: string; value: number }[] }) {
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  const radius = 54, circumference = 2 * Math.PI * radius;
  let offset = 0;
  return <svg viewBox="0 0 140 140" className="donut" aria-hidden="true">
    <circle cx="70" cy="70" r={radius} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="18" />
    {total > 0 && data.filter(entry => entry.value > 0).map(entry => {
      const length = (entry.value / total) * circumference;
      const segment = <circle key={entry.key} className="donut-seg" cx="70" cy="70" r={radius} fill="none" stroke={entry.color} strokeWidth="18" strokeDasharray={`${Math.max(length - 3, 1)} ${circumference}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />;
      offset += length;
      return segment;
    })}
    <text x="70" y="68" textAnchor="middle" className="donut-total">{total}</text>
    <text x="70" y="88" textAnchor="middle" className="donut-caption">active items</text>
  </svg>;
}

export function InsightCharts({ model }: { model: DemoReadModel }) {
  const mix = mixCounts(model);
  const owners = PERSONAS.filter(person => person !== 'Jordan Taylor' && model.ranked.some(row => row.item.owner === person)).map(person => {
    const mine = model.ranked.filter(row => row.item.owner === person);
    return { person, total: mine.length, blocked: mine.filter(row => row.item.blocker.confirmed).length };
  });
  const maxOwner = Math.max(1, ...owners.map(owner => owner.total));
  const sources = new Map<string, number>();
  model.historicalEvidence.forEach(row => sources.set(row.source, (sources.get(row.source) ?? 0) + 1));
  const sourceRows = [...sources].sort((a, b) => b[1] - a[1]);
  const maxSource = Math.max(1, ...sourceRows.map(([, count]) => count));
  const mixText = mix.filter(entry => entry.value).map(entry => `${entry.key} ${entry.value}`).join(', ') || 'no items';

  return <section className="insights" aria-label="Insights">
    <div className="section-heading"><div><h2>Insights</h2><p>Computed from the same deterministic scores and synthetic evidence · No AI estimates</p></div></div>
    <div className="insight-grid">
      <article className="insight-card"><h3>Priority mix</h3>
        <div className="insight-donut"><Donut data={mix} />
          <ul className="legend">{mix.filter(entry => entry.value > 0).map(entry => <li key={entry.key}><i style={{ background: entry.color }} />{entry.key}<strong>{entry.value}</strong></li>)}</ul></div>
        <p className="sr-only">Priority mix: {mixText}.</p>
        <p className="quiet">&ldquo;Uncertain&rdquo; means incomplete evidence leaves the category open.</p></article>
      <article className="insight-card"><h3>Workload by owner</h3>
        {owners.length ? <ul className="bars">{owners.map(owner => <li key={owner.person}>
          <span className="bar-label">{owner.person}<small>{PERSONA_ROLES[owner.person].title}</small></span>
          <span className="bar-track" role="img" aria-label={`${owner.person}: ${owner.total} active, ${owner.blocked} blocked`}><i className="bar-fill" style={{ width: `${(owner.total / maxOwner) * 100}%` }}><i className="bar-blocked" style={{ width: `${(owner.blocked / owner.total) * 100}%` }} /></i></span>
          <strong>{owner.total}</strong></li>)}</ul> : <p>No active work in this view.</p>}
        <p className="quiet"><i className="swatch" style={{ background: '#E5384F' }} /> blocked share of each owner&apos;s items</p></article>
      <article className="insight-card"><h3>Evidence by source</h3>
        {sourceRows.length ? <ul className="bars">{sourceRows.map(([source, count]) => <li key={source}>
          <span className="bar-label">{source}</span>
          <span className="bar-track" role="img" aria-label={`${source}: ${count} notes`}><i className="bar-fill alt" style={{ width: `${(count / maxSource) * 100}%` }} /></span>
          <strong>{count}</strong></li>)}</ul> : <p>No evidence at this snapshot.</p>}
        <p className="quiet">Notes available by 09:00 PST, with origin shown on each note.</p></article>
    </div>
  </section>;
}
