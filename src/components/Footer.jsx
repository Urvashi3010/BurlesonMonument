import { Link } from './Link.jsx';
import { NAV } from './Header.jsx';
import { BUSINESS as B } from '../data.js';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">Burleson Monuments</p>
          <p className="eyebrow">Established {B.est}</p>
          <p className="footer-text">{B.legal} — Family-owned memorial design, lettering, and granite craftsmanship in Burleson, Texas.</p>
        </div>
        <nav aria-label="Footer">
          <p className="footer-h">Navigation</p>
          <ul>
            {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </nav>
        <div>
          <p className="footer-h">Visit &amp; Contact</p>
          <address>
            {B.street}, {B.city}<br />
            Local: <a href={`tel:${B.local.replace(/-/g, '')}`}>{B.local}</a><br />
            Toll-Free: <a href={`tel:${B.tollFree.replace(/-/g, '')}`}>{B.tollFree}</a><br />
            <a href={`mailto:${B.email}`}>{B.email}</a>
          </address>
        </div>
      </div>
      <div className="wrap footer-base">© {new Date().getFullYear()} {B.legal}</div>
    </footer>
  );
}
