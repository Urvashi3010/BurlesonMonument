import { Link, Arrow } from '../components/Link.jsx';
import { Reveal } from '../components/Motion.jsx';
import { ImageCard } from '../components/Cards.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { MEMORIALS } from '../data.js';

export default function Memorials() {
  return (
    <>
      <PageHero eyebrow="Memorial Collections" title="Forms of Permanent" em="Remembrance.">Browse single monuments, companion monuments, slant markers, cremation memorials, and memorial benches. Each is shaped to your family’s design in the granite you choose.</PageHero>
      <section className="section section-tight">
        <div className="wrap collection-list">
          {MEMORIALS.map((m, i) => (
            <Reveal as="article" key={m.slug} className={`collection ${i % 2 ? 'is-flip' : ''}`}>
              <div className="collection-media"><ImageCard href={`#/memorials/${m.slug}`} image={m.image} alt={m.imageAlt} category={m.no} title={m.name} cta="View details" ratio="4/3" /></div>
              <div className="collection-body">
                <p className="eyebrow">{m.no} · {m.tag}</p>
                <h2 className="h3-lg">{m.name}</h2>
                <p className="muted">{m.blurb}</p>
                <dl className="specs"><div><dt>Profile</dt><dd>{m.profileShort}</dd></div><div><dt>Finish</dt><dd>{m.finish}</dd></div><div><dt>Setting</dt><dd>{m.setting}</dd></div></dl>
                <Link to={`/memorials/${m.slug}`} className="text-link caps">View details <Arrow /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
