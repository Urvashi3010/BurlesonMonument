import { IMG } from '../data.js';
import { Arrow } from './Link.jsx';

/** Image card: lift + zoom, glass overlay with a text reveal; caption stays readable below. */
export function ImageCard({ image, alt, category, title, text, ratio = '4/3', cta = 'Inspect plate', onClick, href }) {
  const Tag = href ? 'a' : 'button';
  const props = href ? { href } : { type: 'button', onClick, 'aria-label': `${cta}: ${title}` };
  return (
    <figure className="card">
      <Tag className="card-media" style={{ aspectRatio: ratio }} {...props}>
        <img src={IMG[image] || image} alt={alt} loading="lazy" />
        <span className="card-glass" aria-hidden="true">
          <span className="card-glass-inner">{cta} <Arrow /></span>
        </span>
      </Tag>
      <figcaption>
        <span className="card-meta"><span>{category}</span><span className="card-meta-r">{cta}</span></span>
        <span className="card-title">{title}</span>
        {text && <span className="card-text">{text}</span>}
      </figcaption>
    </figure>
  );
}
