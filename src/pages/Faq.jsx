import { useState } from 'react';
import { Reveal } from '../components/Motion.jsx';
import { Link, Arrow } from '../components/Link.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { FAQS } from '../data.js';

const CATS = ['All', ...new Set(FAQS.map((f) => f.cat))];
export default function Faq() {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(0);
  const items = FAQS.filter((f) => cat === 'All' || f.cat === cat);
  return (
    <>
      <PageHero eyebrow="Questions & Answers" title="Common questions, answered" em="plainly.">Design, granite, proofs, cemetery requirements, ordering, and installation.</PageHero>
      <section className="section section-tight">
        <div className="wrap faq">
          <Reveal className="seg seg-wrap" role="group" aria-label="Filter questions">
            {CATS.map((c) => <button key={c} aria-pressed={cat === c} className={cat === c ? 'is-on' : ''} onClick={() => { setCat(c); setOpen(0); }}>{c}</button>)}
          </Reveal>
          <div className="faq-list" key={cat}>
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`faq-item anim-in ${isOpen ? 'is-open' : ''}`} style={{ '--d': `${i * 60}ms` }}>
                  <h2><button id={`q${i}`} aria-expanded={isOpen} aria-controls={`a${i}`} onClick={() => setOpen(isOpen ? -1 : i)}><span className="faq-cat">{f.cat}</span><span className="faq-q">{f.q}</span><span className="faq-plus" aria-hidden="true" /></button></h2>
                  <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="faq-a"><div><p>{f.a}</p></div></div>
                </div>
              );
            })}
          </div>
          <Reveal><p className="muted">Can’t find your question? <Link to="/contact" className="text-link">Ask us directly <Arrow /></Link></p></Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
