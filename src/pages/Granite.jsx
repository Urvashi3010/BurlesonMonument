import { useState } from 'react';
import { Link, Arrow } from '../components/Link.jsx';
import { Reveal } from '../components/Motion.jsx';
import { Elevation } from '../components/Elevation.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { GRANITES, FINISHES, MEMORIALS } from '../data.js';

export default function Granite() {
  const [gid, setGid] = useState(GRANITES[0].id);
  const g = GRANITES.find((x) => x.id === gid);
  return (
    <>
      <PageHero eyebrow="Natural Stone Selection" title="Granite Colors &" em="Mineral Finishes.">Select any stone below to preview how it tones a memorial. Every stone in our yard may be seen in natural daylight before you choose a final finish or proportion.</PageHero>
      <section className="section section-tight">
        <div className="wrap granite-page">
          <div className="granite-list" role="radiogroup" aria-label="Granite colors">
            {GRANITES.map((x, i) => (
              <Reveal key={x.id} delay={i * 70}>
                <button role="radio" aria-checked={x.id === gid} className={`granite-row ${x.id === gid ? 'is-active' : ''}`} onClick={() => setGid(x.id)}>
                  <span className="granite-chip"><img src={x.img} alt={`${x.name} granite swatch`} /></span>
                  <span className="granite-text"><strong>{x.name}</strong><span>{x.desc}</span><em>{x.finishes.join(' · ')}</em></span>
                  {x.id === gid && <span className="swatch-tag">Active</span>}
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal variant="right" className="granite-preview">
            <div className="blueprint tall"><span className="bp-l">Preview</span><span className="bp-r">{g.name}</span>
              <div className="granite-big"><img key={g.id} src={g.img} alt={`Close view of ${g.name} granite`} /></div>
            </div>
            <div className="preview-forms" aria-label={`${g.name} on each memorial form`}>
              {MEMORIALS.map((m) => <Link key={m.slug} to={`/memorials/${m.slug}`} className="mini-form"><Elevation kind={m.kind} tone={g.tone} shade={g.shade} title={`${m.name} in ${g.name}`} /><span>{m.name}</span></Link>)}
            </div>
            <p className="muted" key={g.id}>{g.long}</p>
            <Link to="/contact" className="text-link caps">Ask about {g.short} <Arrow /></Link>
          </Reveal>
        </div>
      </section>
      <section className="section section-stone">
        <div className="wrap">
          <Reveal><p className="eyebrow">Finishes</p><h2 className="h2">The surface of the stone</h2></Reveal>
          <div className="finish-grid">{FINISHES.map((f, i) => <Reveal key={f.name} delay={i * 80} className="finish"><h3>{f.name}</h3><p className="muted small">{f.desc}</p></Reveal>)}</div>
        </div>
      </section>
      <CtaBand title="See the stone in daylight." text="Visit our display yard to compare granite colors and finishes in person." />
    </>
  );
}
