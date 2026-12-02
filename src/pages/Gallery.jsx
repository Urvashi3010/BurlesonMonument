import { useState } from 'react';
import { Reveal } from '../components/Motion.jsx';
import { ImageCard } from '../components/Cards.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { GALLERY } from '../data.js';

const CATS = ['All', 'Monuments', 'Benches', 'Materials'];
export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [lb, setLb] = useState(null);
  const items = GALLERY.filter((g) => cat === 'All' || g.cat === cat);
  return (
    <>
      <PageHero eyebrow="Curated Gallery" title="Work Set in" em="Stone.">Monuments, benches, and material studies from the Burleson studio and the grounds we serve.</PageHero>
      <section className="section section-tight">
        <div className="wrap">
          <Reveal className="gal-bar">
            <div className="seg" role="group" aria-label="Filter gallery">
              {CATS.map((c) => <button key={c} aria-pressed={cat === c} className={cat === c ? 'is-on' : ''} onClick={() => setCat(c)}>{c}</button>)}
            </div>
            <p className="muted small" aria-live="polite">{items.length} {items.length === 1 ? 'plate' : 'plates'}</p>
          </Reveal>
          <div className="masonry" key={cat}>
            {items.map((it, i) => (
              <div className="masonry-item anim-in" style={{ '--d': `${i * 80}ms` }} key={it.id}>
                <ImageCard {...it} category={it.cat} onClick={() => setLb(i)} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      {lb !== null && <Lightbox items={items} index={lb} onClose={() => setLb(null)} onIndex={setLb} />}
    </>
  );
}
