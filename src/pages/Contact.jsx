import { Reveal } from '../components/Motion.jsx';
import { Link, Arrow } from '../components/Link.jsx';
import { ConsultForm } from '../components/ConsultForm.jsx';
import { PageHero } from './PageHero.jsx';
import { BUSINESS as B } from '../data.js';

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Personalization & Consultation" title="Begin a Thoughtful" em="Memorial Design.">Whether you are planning ahead or honoring a loved one recently lost, our designers sit with your family to explore granite colors, meaningful epitaphs, bronze accents, and bespoke motifs—preparing a clear scale drawing before any stone is cut.</PageHero>
      <section className="section section-tight">
        <div className="wrap consult">
          <Reveal className="contact-mini">
            <div><span className="label">Showroom &amp; Design Studio</span><p>{B.street}<br />{B.city}</p></div>
            <div className="two"><div><span className="label">Local telephone</span><p><a href="tel:8172952662">{B.local}</a></p></div><div><span className="label">Toll-free</span><p><a href="tel:18008632662">{B.tollFree}</a></p></div></div>
            <div><span className="label">Email</span><p><a href={`mailto:${B.email}`}>{B.email}</a></p></div>
            <div><span className="label">Display yard</span><p className="muted small">Every stone in our yard may be seen in natural daylight before selecting a final finish or proportion.</p></div>
            <div className="contact-links"><Link to="/faq" className="text-link">Read the FAQ <Arrow /></Link><Link to="/memorials" className="text-link">Browse memorials <Arrow /></Link></div>
          </Reveal>
          <Reveal variant="right"><ConsultForm /></Reveal>
        </div>
      </section>
    </>
  );
}
