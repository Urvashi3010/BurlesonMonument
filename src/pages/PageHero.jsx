import { Eyebrow, Link } from '../components/Link.jsx';
import { Reveal, SplitHeading } from '../components/Motion.jsx';

export function PageHero({ eyebrow, title, em, children, crumbs }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs && <nav aria-label="Breadcrumb" className="crumbs">{crumbs.map((c, i) => c.to ? <span key={i}><Link to={c.to}>{c.label}</Link> / </span> : <span key={i} aria-current="page">{c.label}</span>)}</nav>}
        <Reveal variant="fade"><Eyebrow rule>{eyebrow}</Eyebrow></Reveal>
        <SplitHeading as="h1" text={title} em={em} className="display" delay={100} />
        {children && <Reveal delay={300}><p className="lead">{children}</p></Reveal>}
      </div>
    </section>
  );
}
export function CtaBand({ title = 'A conversation costs nothing.', text = 'Begin a thoughtful memorial design with an unhurried, no-obligation consultation.' }) {
  return (
    <section className="section section-navy cta-band">
      <div className="wrap cta-inner">
        <div><Reveal><Eyebrow>When you’re ready</Eyebrow></Reveal><SplitHeading text={title} className="h2 on-dark" /><Reveal delay={150}><p className="on-dark-muted">{text}</p></Reveal></div>
        <Reveal delay={250} className="cta-actions"><a className="btn btn-solid" href="#/contact"><span>Request a Consultation</span></a><a className="btn btn-light" href="tel:8172952662"><span>Call 817-295-2662</span></a></Reveal>
      </div>
    </section>
  );
}
