import { useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { usePath, useTitle } from './hooks.js';
import Home from './pages/Home.jsx';
import Memorials from './pages/Memorials.jsx';
import MemorialDetail from './pages/MemorialDetail.jsx';
import Granite from './pages/Granite.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Faq from './pages/Faq.jsx';
import Contact from './pages/Contact.jsx';
import { Link } from './components/Link.jsx';
import { PageHero } from './pages/PageHero.jsx';

const TITLES = { '/': '', '/memorials': 'Memorials', '/granite-colors': 'Granite Colors', '/gallery': 'Gallery', '/our-story': 'Our Story', '/faq': 'FAQ', '/contact': 'Contact' };

function Route({ path }) {
  const p = path.replace(/\/+$/, '') || '/';
  const detail = p.match(/^\/memorials\/([^/]+)$/);
  if (detail) return <MemorialDetail slug={detail[1]} />;
  switch (p) {
    case '/': return <Home />;
    case '/memorials': return <Memorials />;
    case '/granite-colors': return <Granite />;
    case '/gallery': return <Gallery />;
    case '/our-story': return <About />;
    case '/faq': return <Faq />;
    case '/contact': return <Contact />;
    default: return <PageHero eyebrow="404" title="This page could not be" em="found."><Link to="/" className="text-link">Return home</Link></PageHero>;
  }
}

export default function App() {
  const path = usePath();
  const p = path.replace(/\/+$/, '') || '/';
  useTitle(/^\/memorials\/[^/]+$/.test(p) ? false : TITLES[p]);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header path={p} />
      <main id="main" tabIndex="-1" key={p} className="page">
        <Route path={p} />
      </main>
      <Footer />
    </>
  );
}
