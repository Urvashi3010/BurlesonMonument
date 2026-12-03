import { useState } from 'react';
import { Link, Button, Arrow } from '../components/Link.jsx';
import { Reveal } from '../components/Motion.jsx';
import { Elevation } from '../components/Elevation.jsx';
import { GranitePicker } from '../components/GranitePicker.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { MemorialPhoto } from '../components/MemorialPhoto.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { MEMORIAL_CATEGORIES, GRANITES, FINISHES } from '../data.js';
import { useTitle } from '../hooks.js';

export default function MemorialDetail({ slug }) {
  const idx = MEMORIAL_CATEGORIES.findIndex((category) => category.slug === slug);
  const memorial = MEMORIAL_CATEGORIES[idx];
  const [gid, setGid] = useState(GRANITES[0].id);
  const [fin, setFin] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [availablePhotos, setAvailablePhotos] = useState({});
  useTitle(memorial ? memorial.name : 'Memorial not found');
  if (!memorial) return (
    <PageHero eyebrow="Not found" title="That memorial could not be" em="found."><Link to="/memorials" className="text-link">Back to all memorials <Arrow /></Link></PageHero>
  );

  const gallery = memorial.gallery;
  const cover = gallery[0];
  const lightboxItems = gallery.filter((image) => availablePhotos[image.id]).map((image) => availablePhotos[image.id]);
  const granite = GRANITES.find((item) => item.id === gid);
  const finishes = granite.finishes;
  const activeFinish = finishes.includes(fin) ? fin : finishes[0];
  const next = MEMORIAL_CATEGORIES[(idx + 1) % MEMORIAL_CATEGORIES.length];
  const related = MEMORIAL_CATEGORIES.filter((category) => category.slug !== memorial.slug).slice(0, 3);
  const openPhoto = (id) => {
    const imageIndex = lightboxItems.findIndex((image) => image.id === id);
    if (imageIndex >= 0) setLightboxIndex(imageIndex);
  };

  return (
    <>
      <PageHero eyebrow={`${memorial.no} · ${memorial.tag}`} title={memorial.name} crumbs={[{ label: 'Home', to: '/' }, { label: 'Memorials', to: '/memorials' }, { label: memorial.name }]}>{memorial.intro}</PageHero>
      <section className="section section-tight">
        <div className="wrap memorial-back"><Link to="/memorials" className="text-link caps"><Arrow dir="left" />Back to Memorials</Link></div>
        <div className="wrap detail">
          <Reveal variant="left" className="detail-media">
            <div className={`detail-photo ${cover ? '' : 'detail-photo-illustration'}`}>
              {cover
                ? <MemorialPhoto item={cover} kind={memorial.kind} className="memorial-photo-cover" />
                : <Elevation kind={memorial.kind} title={`${memorial.name} architectural preview`} />}
            </div>
            <div className="blueprint">
              <span className="bp-l">Architectural elevation</span><span className="bp-r">{granite.name} · {activeFinish}</span>
              <Elevation kind={memorial.kind} tone={granite.tone} shade={granite.shade} title={`${memorial.name} elevation in ${granite.name}`} />
              <span className="bp-bl">Scale proportion study</span>
            </div>
          </Reveal>
          <div className="detail-body">
            <Reveal><h2 className="h3-lg">About this memorial</h2><p className="muted">{memorial.blurb}</p></Reveal>
            <Reveal delay={60}><h2 className="h3-lg">Available profiles</h2><ul className="chips">{memorial.profiles.map((profile) => <li key={profile}>{profile}</li>)}</ul></Reveal>
            <Reveal delay={100}>
              <h2 className="h3-lg">Finishes</h2>
              <div className="seg seg-wide" role="group" aria-label="Finish">
                {finishes.map((finish) => <button key={finish} aria-pressed={activeFinish === finish} className={activeFinish === finish ? 'is-on' : ''} onClick={() => setFin(finish)}>{finish}</button>)}
              </div>
              <p className="muted small finish-desc" key={activeFinish}>{FINISHES.find((finish) => finish.name === activeFinish)?.desc} {memorial.finish}.</p>
            </Reveal>
            <Reveal delay={140}><h2 className="h3-lg">Granite options</h2><GranitePicker granites={GRANITES} value={gid} onChange={setGid} compact />
              <p className="muted small" key={granite.id}>{granite.long}</p></Reveal>
            <Reveal delay={180}><dl className="specs"><div><dt>Setting</dt><dd>{memorial.setting}</dd></div></dl>
              <div className="detail-actions"><Button to="/contact" arrow>Inquire about this style</Button><Button to="/granite-colors" variant="ghost">All granite colors</Button></div></Reveal>
          </div>
        </div>
      </section>
      <section className="section section-stone memorial-gallery-section">
        <div className="wrap">
          <Reveal className="memorial-gallery-heading">
            <div><p className="eyebrow">{gallery.length} image slots · {lightboxItems.length} {lightboxItems.length === 1 ? 'photo' : 'photos'} ready</p><h2 className="h2">A closer look at {memorial.name}</h2></div>
            <p className="muted small">Add files named 01.jpg–10.jpg under public/images/memorials/{memorial.slug}/. Loaded photos open in the Lightbox.</p>
          </Reveal>
          <div className="memorial-gallery">
            {gallery.map((image) => (
              <div className="memorial-gallery-item" key={image.id}>
                <MemorialPhoto
                  item={image}
                  onLoaded={(loadedImage) => setAvailablePhotos((photos) => ({ ...photos, [loadedImage.id]: loadedImage }))}
                  onOpen={openPhoto}
                />
                <p className="memorial-gallery-caption">{image.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="wrap">
          <Reveal><p className="eyebrow">Continue exploring</p><h2 className="h2">Related memorials</h2></Reveal>
          <ul className="related">{related.map((category, i) => <Reveal as="li" key={category.slug} delay={i * 70}><Link to={`/memorials/${category.slug}`}><span className="coll-no">{category.no}</span><span>{category.name}<small>{category.tag}</small></span><Arrow /></Link></Reveal>)}</ul>
          <Reveal><Link to={`/memorials/${next.slug}`} className="text-link caps">Next: {next.name} <Arrow /></Link></Reveal>
        </div>
      </section>
      <CtaBand />
      {lightboxIndex !== null && <Lightbox items={lightboxItems} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onIndex={setLightboxIndex} />}
    </>
  );
}
