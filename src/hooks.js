import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
export const prefersReducedMotion = () => !!mq?.matches;
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => { mq?.addEventListener('change', cb); return () => mq?.removeEventListener('change', cb); },
    () => !!mq?.matches, () => false);
}

/** True once the element has entered the viewport (stays true). */
export function useInView(options = { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

/** Hash router: '#/memorials/single-monuments' → '/memorials/single-monuments'. */
const getPath = () => (window.location.hash.replace(/^#/, '') || '/').split('?')[0] || '/';
export function usePath() {
  return useSyncExternalStore(
    (cb) => { window.addEventListener('hashchange', cb); return () => window.removeEventListener('hashchange', cb); },
    getPath, () => '/');
}

export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setY(window.scrollY)); };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return y;
}

export function useTitle(title) {
  useEffect(() => {
    if (title === false) return; document.title = title ? `${title} · Burleson Monuments` : 'Burleson Monuments — Enduring stone, shaped with quiet reverence'; }, [title]);
}
