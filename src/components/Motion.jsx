import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from '../hooks.js';

/** Scroll-triggered reveal. variants: up | fade | left | right | scale */
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`reveal reveal-${variant} ${seen ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` }} {...rest}>{children}</Tag>
  );
}

/** Word-by-word masked heading reveal. `em` renders an italic tail. */
export function SplitHeading({ as: Tag = 'h2', text, em, className = '', delay = 0, id }) {
  const [ref, seen] = useInView({ threshold: 0.4, rootMargin: '0px 0px -5% 0px' });
  const words = [...text.split(' ').map((w) => ({ w })), ...(em ? em.split(' ').map((w) => ({ w, em: true })) : [])];
  return (
    <Tag ref={ref} id={id} className={`split ${seen ? 'is-in' : ''} ${className}`} aria-label={[text, em].filter(Boolean).join(' ')}>
      {words.map((o, i) => (
        <span key={i} aria-hidden="true">
          <span className="split-mask"><span className={`split-word ${o.em ? 'is-em' : ''}`} style={{ '--i': i, '--base': `${delay}ms` }}>{o.w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Gentle scroll parallax: moves its child image by a fraction of scroll offset. */
export function Parallax({ speed = 0.08, className = '', children }) {
  const wrap = useRef(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (reducedMotion) {
      el.style.setProperty('--py', '0px');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      const offset = Math.max(-50, Math.min(50, (r.top + r.height / 2 - vh / 2) * -speed));
      el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [speed, reducedMotion]);
  return <div ref={wrap} className={`parallax ${className}`}><div className="parallax-inner">{children}</div></div>;
}
