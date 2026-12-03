import { useState } from 'react';
import { IMG } from '../data.js';
import { Elevation } from './Elevation.jsx';

export function MemorialPhoto({ item, kind, className = '', onLoaded, onOpen }) {
  const [src, setSrc] = useState(IMG[item.image] || item.image);
  const [fallbackTried, setFallbackTried] = useState(false);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);
  const Tag = onOpen ? 'button' : 'div';

  const handleError = () => {
    const fallback = item.fallbackImage && (IMG[item.fallbackImage] || item.fallbackImage);
    if (fallback && !fallbackTried && src !== fallback) {
      setFallbackTried(true);
      setSrc(fallback);
      return;
    }
    setMissing(true);
  };

  const handleLoad = () => {
    setReady(true);
    onLoaded?.({ ...item, image: src });
  };

  return (
    <Tag
      type={onOpen ? 'button' : undefined}
      className={`memorial-photo ${className}`}
      disabled={onOpen ? !ready : undefined}
      onClick={onOpen ? () => onOpen(item.id) : undefined}
      aria-label={onOpen ? `View ${item.title}` : undefined}
    >
      {missing ? (
        <span className="memorial-photo-empty" role="img" aria-label={`${item.title}; photo not added`}>
          {kind && <Elevation kind={kind} title={`${item.cat} architectural preview`} />}
          <span className="memorial-photo-slot">{item.slot} / 10</span>
          <span className="memorial-photo-title">{item.title}</span>
          <span className="memorial-photo-path">public{item.image}</span>
        </span>
      ) : (
        <img src={src} alt={item.alt} loading="lazy" onLoad={handleLoad} onError={handleError} />
      )}
    </Tag>
  );
}
