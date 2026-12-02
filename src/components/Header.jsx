import { useEffect, useState } from 'react';
import { Link, Button } from './Link.jsx';
import { useScrollY } from '../hooks.js';

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/memorials', label: 'Memorials' },
  { to: '/granite-colors', label: 'Granite Colors' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];
const isActive = (path, to) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'));

export const Logo = ({ light }) => (
  <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Burleson Monuments — home">
    <svg width="18" height="26" viewBox="0 0 18 26" fill="none" aria-hidden="true">
      <path d="M2 25V9a7 7 0 0 1 14 0v16M2 25h14M5 25V10a4 4 0 0 1 8 0v15" stroke="currentColor" strokeWidth="1.1" />
    </svg>
    <span>Burleson Monuments</span>
  </Link>
);

export function Header({ path }) {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const scrolled = y > 24;
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('menu-open'); };
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <Logo />
        <nav className="nav" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`nav-link ${isActive(path, n.to) ? 'is-active' : ''}`}
              aria-current={isActive(path, n.to) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <Button to="/contact" className="header-cta">Request a Consultation</Button>
        <button className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={!open ? '' : undefined}>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link key={n.to} to={n.to} style={{ '--i': i }} className={`mobile-link ${isActive(path, n.to) ? 'is-active' : ''}`}
              aria-current={isActive(path, n.to) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <Button to="/contact" arrow>Request a Consultation</Button>
      </div>
    </header>
  );
}
