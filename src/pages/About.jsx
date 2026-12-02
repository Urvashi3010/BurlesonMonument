import { Link, Arrow } from '../components/Link.jsx';
import { Reveal, SplitHeading, Parallax } from '../components/Motion.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { BUSINESS as B, IMG, STORY_STEPS } from '../data.js';

export default function About() {
  return (
    <>
      <PageHero eyebrow={`Our Story · Since ${B.est}`} title="A family business, built on" em="quiet care.">Burleson Monument Design &amp; Mfg., Inc. has served Texas families from Burleson since {B.est}, with unhurried guidance, bespoke design, and lasting craftsmanship.</PageHero>
      <section className="section section-white">
        <div className="wrap heritage">
          <Reveal variant="left" className="heritage-media"><div className="matte"><Parallax speed={0.05}><img src={IMG.heritage} alt="Sunlit cemetery grounds with mature trees and old family stones" /></Parallax></div><p className="plate"><em>Fig 01 — Quiet grounds &amp; enduring family stones</em><span>Est. {B.est}</span></p></Reveal>
          <div>
            <SplitHeading text="Crafting Memories Since 1970" className="h2" />
            <Reveal delay={150} className="two-col">
              <p>Choosing a memorial is a deeply personal decision, often reached during quiet reflection. Since {B.est}, our family business in Burleson has offered families an unhurried, welcoming setting—guided by patience, transparency, and genuine respect.</p>
              <p>From selecting the right granite color and composing meaningful lettering to preparing scale design drawings and coordinating directly with cemetery officials, every stage is overseen with personal attention and seasoned craftsmanship.</p>
            </Reveal>
            <Reveal delay={250} className="trio">
              <div><h3>Unhurried Guidance</h3><p>Personal family consultations conducted without pressure or rush.</p></div>
              <div><h3>Scale Design Proofs</h3><p>Detailed drawings reviewed with your family before any stone is carved.</p></div>
              <div><h3>Cemetery Liaison</h3><p>Direct coordination with cemetery guidelines and foundation setting.</p></div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section section-navy">
        <div className="wrap craft">
          <Reveal variant="left"><div className="craft-frame"><Parallax speed={0.06}><img src={IMG.craft} alt="A craftsman’s hands finishing an oak leaf and acorn relief on granite" loading="lazy" /></Parallax></div><p className="plate"><em>Fig 02 — Hand-finished oak leaf and acorn botanical relief</em><span>Studio craft</span></p></Reveal>
          <div>
            <Reveal><p className="eyebrow">Materials &amp; Craftsmanship</p></Reveal>
            <SplitHeading text="Shaped for Permanence," em="Carved by Hand & Eye" className="h2 on-dark" />
            <ol className="steps">{STORY_STEPS.map((s, i) => <Reveal as="li" key={s.n} delay={200 + i * 120}><span className="step-n">{s.n}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></Reveal>)}</ol>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap about-links">
          <Reveal><h2 className="h3-lg">Keep exploring</h2></Reveal>
          <Reveal as="ul" delay={100} className="related">
            <li><Link to="/memorials"><span className="coll-no">01</span><span>Memorials<small>Five collections of permanent remembrance</small></span><Arrow /></Link></li>
            <li><Link to="/faq"><span className="coll-no">02</span><span>Questions &amp; answers<small>Design, proofs, cemeteries and installation</small></span><Arrow /></Link></li>
            <li><Link to="/contact"><span className="coll-no">03</span><span>Visit the studio<small>{B.street}, {B.city}</small></span><Arrow /></Link></li>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
