import { useState } from 'react';
import { Link, Button, Arrow } from '../components/Link.jsx';
import { Reveal } from '../components/Motion.jsx';
import { Elevation } from '../components/Elevation.jsx';
import { GranitePicker } from '../components/GranitePicker.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { IMG, MEMORIALS, GRANITES, FINISHES } from '../data.js';
import { useTitle } from '../hooks.js';

export default function MemorialDetail({ slug }) {
  const idx = MEMORIALS.findIndex((m) => m.slug === slug);
  const m = MEMORIALS[idx];
  const [gid, setGid] = useState(GRANITES[0].id);
  const [fin, setFin] = useState(null);
  useTitle(m ? m.name : 'Memorial not found');
  if (!m) return (
    <PageHero eyebrow="Not found" title="That memorial could not be" em="found."><Link to="/memorials" className="text-link">Back to all memorials <Arrow /></Link></PageHero>
  );
  const g = GRANITES.find((x) => x.id === gid);
  const finishes = g.finishes;
  const active = finishes.includes(fin) ? fin : finishes[0];
  const next = MEMORIALS[(idx + 1) % MEMORIALS.length];
  const others = MEMORIALS.filter((x) => x.slug !== m.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${m.no} · ${m.tag}`} title={m.name} crumbs={[{ label: 'Home', to: '/' }, { label: 'Memorials', to: '/memorials' }, { label: m.name }]}>{m.blurb}</PageHero>
      <section className="section section-tight">
        <div className="wrap detail">
          <Reveal variant="left" className="detail-media">
            <div className="detail-photo"><img src={IMG[m.image]} alt={m.imageAlt} /></div>
            <div className="blueprint">
              <span className="bp-l">Architectural elevation</span><span className="bp-r">{g.name} · {active}</span>
              <Elevation kind={m.kind} tone={g.tone} shade={g.shade} title={`${m.name} elevation in ${g.name}`} />
              <span className="bp-bl">Scale proportion study</span>
            </div>
          </Reveal>
          <div className="detail-body">
            <Reveal><h2 className="h3-lg">Available profiles</h2><ul className="chips">{m.profiles.map((p) => <li key={p}>{p}</li>)}</ul></Reveal>
            <Reveal delay={80}>
              <h2 className="h3-lg">Finishes</h2>
              <div className="seg seg-wide" role="group" aria-label="Finish">
                {finishes.map((f) => <button key={f} aria-pressed={active === f} className={active === f ? 'is-on' : ''} onClick={() => setFin(f)}>{f}</button>)}
              </div>
              <p className="muted small finish-desc" key={active}>{FINISHES.find((f) => f.name === active)?.desc} {m.finish}.</p>
            </Reveal>
            <Reveal delay={120}><h2 className="h3-lg">Granite options</h2><GranitePicker granites={GRANITES} value={gid} onChange={setGid} compact />
              <p className="muted small" key={g.id}>{g.long}</p></Reveal>
            <Reveal delay={160}><dl className="specs"><div><dt>Setting</dt><dd>{m.setting}</dd></div></dl>
              <div className="detail-actions"><Button to="/contact" arrow>Inquire about this style</Button><Button to="/granite-colors" variant="ghost">All granite colors</Button></div></Reveal>
          </div>
        </div>
      </section>
      <section className="section section-stone section-tight">
        <div className="wrap">
          <Reveal><p className="eyebrow">Related memorials</p></Reveal>
          <ul className="related">{others.map((o, i) => <Reveal as="li" key={o.slug} delay={i * 90}><Link to={`/memorials/${o.slug}`}><span className="coll-no">{o.no}</span><span>{o.name}<small>{o.tag}</small></span><Arrow /></Link></Reveal>)}</ul>
          <Reveal><Link to={`/memorials/${next.slug}`} className="text-link caps">Next: {next.name} <Arrow /></Link></Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
