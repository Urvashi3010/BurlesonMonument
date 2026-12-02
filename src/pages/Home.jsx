import { useState } from 'react';
import { Link, Button, Eyebrow, Arrow } from '../components/Link.jsx';
import { Reveal, SplitHeading, Parallax } from '../components/Motion.jsx';
import { Elevation } from '../components/Elevation.jsx';
import { GranitePicker } from '../components/GranitePicker.jsx';
import { ImageCard } from '../components/Cards.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { ConsultForm } from '../components/ConsultForm.jsx';
import { BUSINESS as B, IMG, MEMORIALS, GRANITES, GALLERY, STORY_STEPS } from '../data.js';

export default function Home() {
  const [mi, setMi] = useState(0);
  const [gid, setGid] = useState(GRANITES[0].id);
  const [filter, setFilter] = useState('All');
  const [lb, setLb] = useState(null);
  const m = MEMORIALS[mi];
  const g = GRANITES.find((x) => x.id === gid);
  const picks = ['companion', 'bench', 'materials'].map((id) => GALLERY.find((x) => x.id === id));
  const shown = picks.filter((p) => filter === 'All' || p.cat === filter);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Reveal variant="fade"><Eyebrow rule>Burleson, Texas · Established {B.est}</Eyebrow></Reveal>
            <SplitHeading as="h1" text="Enduring stone, shaped with quiet" em="reverence." className="display" delay={120} />
            <Reveal delay={380}><p className="lead">A memorial is more than carved granite—it is a permanent place of memory, gratitude, and family heritage. Since {B.est}, Burleson Monuments has walked alongside families with unhurried guidance, bespoke design, and lasting craftsmanship.</p></Reveal>
            <Reveal delay={480} className="hero-actions">
              <Button to="/memorials" arrow>Explore Memorials</Button>
              <Button to="/contact" variant="ghost">Request a Consultation</Button>
            </Reveal>
            <Reveal delay={600} className="hero-stats">
              <div><strong>{B.est}</strong><span>Family founded</span></div>
              <div><strong>Custom</strong><span>Design &amp; lettering</span></div>
              <div><strong>Ellison St.</strong><span>Burleson studio</span></div>
            </Reveal>
          </div>
          <Reveal variant="scale" delay={150} className="hero-art">
            <div className="arch-frame"><div className="arch">
              <Parallax speed={0.1}><img src={IMG.heroArch} alt="A pale granite upright monument with carved scrollwork beneath live oaks on quiet cemetery grounds" /></Parallax>
            </div></div>
            <p className="plate"><em>Classic Georgia Gray · Sculpted Serpentine Top</em><span>Plate I</span></p>
          </Reveal>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="heritage-h">
        <div className="wrap">
          <Reveal className="section-head"><Eyebrow>01. Heritage &amp; Care</Eyebrow><span className="section-head-r">{B.legal}</span></Reveal>
          <div className="heritage">
            <Reveal variant="left" className="heritage-media">
              <div className="matte"><img src={IMG.heritage} alt="Sunlit cemetery grounds with mature trees and old family stones" loading="lazy" /></div>
              <p className="plate"><em>Fig 01 — Quiet grounds &amp; enduring family stones</em><span>Est. {B.est}</span></p>
            </Reveal>
            <div>
              <SplitHeading id="heritage-h" text="Crafting Memories Since 1970" className="h2" />
              <Reveal delay={150} className="two-col">
                <p>Choosing a memorial is a deeply personal decision, often reached during quiet reflection. Since {B.est}, our family business in Burleson has offered families an unhurried, welcoming setting—guided by patience, transparency, and genuine respect.</p>
                <p>From selecting the right granite color and composing meaningful lettering to preparing scale design drawings and coordinating directly with cemetery officials, every stage is overseen with personal attention and seasoned craftsmanship.</p>
              </Reveal>
              <Reveal delay={250} className="trio">
                <div><h3>Unhurried Guidance</h3><p>Personal family consultations conducted without pressure or rush.</p></div>
                <div><h3>Scale Design Proofs</h3><p>Detailed drawings reviewed with your family before any stone is carved.</p></div>
                <div><h3>Cemetery Liaison</h3><p>Direct coordination with cemetery guidelines and foundation setting.</p></div>
              </Reveal>
              <Reveal delay={300}><Link to="/our-story" className="text-link">Read our story <Arrow /></Link></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-stone" aria-labelledby="coll-h">
        <div className="wrap">
          <Reveal><Eyebrow>02. Memorial Collections</Eyebrow></Reveal>
          <div className="coll-head">
            <SplitHeading id="coll-h" text="Forms of Permanent Remembrance" className="h2" />
            <Reveal delay={200}><p className="muted small">Select a memorial silhouette below to inspect its architectural profile, proportions, and finish options in your chosen granite tone.</p></Reveal>
          </div>
          <div className="coll">
            <div className="coll-list" role="tablist" aria-label="Memorial collections" aria-orientation="vertical">
              {MEMORIALS.map((x, i) => (
                <button key={x.slug} role="tab" id={`tab-${x.slug}`} aria-selected={i === mi} aria-controls="coll-panel" tabIndex={i === mi ? 0 : -1}
                  className={`coll-item ${i === mi ? 'is-active' : ''}`} onClick={() => setMi(i)}
                  onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + MEMORIALS.length) % MEMORIALS.length; setMi(n); document.getElementById(`tab-${MEMORIALS[n].slug}`)?.focus(); } }}>
                  <span className="coll-no">{x.no}</span>
                  <span className="coll-name">{x.name}<small>{x.tag}</small></span>
                  <span className="coll-arrow"><Arrow /></span>
                </button>
              ))}
            </div>
            <div className="coll-panel" id="coll-panel" role="tabpanel" aria-labelledby={`tab-${m.slug}`}>
              <div className="blueprint">
                <span className="bp-l">Architectural elevation</span><span className="bp-r">{g.name}</span>
                <Elevation kind={m.kind} tone={g.tone} shade={g.shade} title={`${m.name} elevation in ${g.name}`} />
                <span className="bp-bl">Scale proportion study</span><span className="bp-br"><em>Written CAD proofs prepared per family</em></span>
              </div>
              <div key={m.slug} className="panel-body">
                <p className="eyebrow">{m.no} · {m.tag}</p>
                <div className="panel-title"><h3>{m.name}</h3><Link to={`/memorials/${m.slug}`} className="text-link caps">Inquire about style <Arrow /></Link></div>
                <p className="muted">{m.blurb}</p>
                <dl className="specs"><div><dt>Profile</dt><dd>{m.profileShort}</dd></div><div><dt>Finish</dt><dd>{m.finish}</dd></div><div><dt>Setting</dt><dd>{m.setting}</dd></div></dl>
              </div>
            </div>
          </div>
          <div className="granite-block">
            <div className="coll-head">
              <div><Eyebrow>Natural stone selection</Eyebrow><SplitHeading text="Granite Colors & Mineral Finishes" className="h3-lg" /></div>
              <p className="muted small">Select any stone hue below to preview how it tones the architectural elevation above.</p>
            </div>
            <GranitePicker granites={GRANITES} value={gid} onChange={setGid} compact />
            <Reveal><Link to="/granite-colors" className="text-link">All granite colors &amp; finishes <Arrow /></Link></Reveal>
          </div>
        </div>
      </section>

      <section className="section section-navy" aria-labelledby="craft-h">
        <div className="wrap craft">
          <Reveal variant="left">
            <div className="craft-frame"><Parallax speed={0.06}><img src={IMG.craft} alt="A craftsman’s hands finishing an oak leaf and acorn relief on a block of granite" loading="lazy" /></Parallax></div>
            <p className="plate"><em>Fig 02 — Hand-finished oak leaf and acorn botanical relief</em><span>Studio craft</span></p>
          </Reveal>
          <div>
            <Reveal><Eyebrow>03. Materials &amp; Craftsmanship</Eyebrow></Reveal>
            <SplitHeading id="craft-h" text="Shaped for Permanence," em="Carved by Hand & Eye" className="h2 on-dark" />
            <ol className="steps">
              {STORY_STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={200 + i * 120}><span className="step-n">{s.n}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gal-h">
        <div className="wrap">
          <Reveal><Eyebrow>04. Curated Gallery</Eyebrow></Reveal>
          <div className="gal-head">
            <SplitHeading id="gal-h" text="Work Set in Stone" className="h2" />
            <div className="gal-tools">
              <div className="seg" role="group" aria-label="Filter featured work">
                {['All', 'Monuments', 'Benches', 'Materials'].map((c) => <button key={c} aria-pressed={filter === c} className={filter === c ? 'is-on' : ''} onClick={() => setFilter(c)}>{c}</button>)}
              </div>
              <Link to="/gallery" className="text-link caps">View gallery <Arrow /></Link>
            </div>
          </div>
          <div className="feature-grid" key={filter}>
            {shown.map((it, i) => (
              <div key={it.id} className={`feature f-${it.id} anim-in`} style={{ '--d': `${i * 90}ms` }}>
                <ImageCard {...it} category={it.cat} ratio={it.ratio} onClick={() => setLb(picks.indexOf(it))} />
              </div>
            ))}
            {filter === 'All' && (
              <Reveal className="quote-block">
                <p className="eyebrow">Showroom viewing</p>
                <blockquote>“Every stone in our yard may be seen in natural daylight before selecting a final finish or proportion.”</blockquote>
                <p className="muted small">Visit our display yard at {B.street}, {B.city.replace(', TX', ', TX ')} to view full-size upright monuments, companion stones, slant markers, and memorial benches in person.</p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="consult-h">
        <div className="wrap consult">
          <div>
            <Reveal><Eyebrow>05. Personalization &amp; Consultation</Eyebrow></Reveal>
            <SplitHeading id="consult-h" text="Begin a Thoughtful Memorial Design" className="h2" />
            <Reveal delay={200}><p className="muted">Whether you are planning ahead or honoring a loved one recently lost, our designers sit with your family to explore granite colors, meaningful epitaphs, bronze accents, and bespoke motifs—preparing a clear scale drawing before any stone is cut.</p></Reveal>
            <Reveal delay={280} className="contact-mini">
              <div><span className="label">Showroom &amp; Design Studio</span><p>{B.street}, {B.city}</p></div>
              <div className="two"><div><span className="label">Local telephone</span><p><a href="tel:8172952662">{B.local}</a></p></div><div><span className="label">Toll-free</span><p><a href="tel:18008632662">{B.tollFree}</a></p></div></div>
              <div><span className="label">Email</span><p><a href={`mailto:${B.email}`}>{B.email}</a></p></div>
            </Reveal>
          </div>
          <Reveal variant="right"><ConsultForm initialStyle={m.name} compact /></Reveal>
        </div>
      </section>
      {lb !== null && <Lightbox items={picks} index={lb} onClose={() => setLb(null)} onIndex={setLb} />}
    </>
  );
}
