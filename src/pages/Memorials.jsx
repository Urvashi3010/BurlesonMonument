import { Link, Arrow } from '../components/Link.jsx';
import { Reveal } from '../components/Motion.jsx';
import { MemorialPhoto } from '../components/MemorialPhoto.jsx';
import { PageHero, CtaBand } from './PageHero.jsx';
import { MEMORIAL_CATEGORIES } from '../data.js';
import { Elevation } from '../components/Elevation.jsx';

function CategoryGrid({ categories }) {
  return (
    <div className="memorial-category-grid">
      {categories.map((category, i) => {
        const cover = category.gallery[0];
        return (
          <Reveal as="article" key={category.slug} delay={i % 4 * 60} className="memorial-category">
            <Link to={`/memorials/${category.slug}`} className="memorial-category-link" aria-label={`Explore ${category.name}`}>
              <div className="memorial-category-art">
                {cover ? (
  <MemorialPhoto
    item={cover}
    kind={category.kind}
    className="memorial-photo-category"
  />
) : (
  <Elevation
    kind={category.kind}
    title={`${category.name} architectural preview`}
  />
)}
                <span className="memorial-category-no">{category.no}</span>
              </div>
              <span className="memorial-category-copy">
                <span className="memorial-category-tag">{category.tag}</span>
                <span className="memorial-category-name">{category.name}</span>
                <span className="memorial-category-cta">Explore collection <Arrow /></span>
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function Memorials() {
  const mainCategories = MEMORIAL_CATEGORIES.filter((category) => category.group === 'main');
  const offeredCategories = MEMORIAL_CATEGORIES.filter((category) => category.group === 'offered');
  return (
    <>
      <PageHero eyebrow="Memorial Collections" title="Forms of Permanent" em="Remembrance.">Explore our memorial offerings, from simple markers to individually shaped monuments. Each design is considered with care, crafted in enduring stone, and personalized for the life it honors.</PageHero>
      <section className="section memorial-catalog">
        <div className="wrap">
          <div className="memorial-group-head">
            <div><p className="eyebrow">01 — 08 · Main collections</p><h2 className="h2">Memorials for every story</h2></div>
            <p className="muted small">Select a collection to explore its forms, materials, and available photography.</p>
          </div>
          <CategoryGrid categories={mainCategories} />
          <div className="memorial-offered">
            <div className="memorial-group-head">
              <div><p className="eyebrow">09 — 16 · Also offered</p><h2 className="h2">Details that make it personal</h2></div>
              <p className="muted small">Additional memorial forms and finishing details, thoughtfully connected to the collections above.</p>
            </div>
            <CategoryGrid categories={offeredCategories} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
