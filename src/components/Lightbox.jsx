
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { IMG } from '../data.js';

export function Lightbox({ items, index, onClose, onIndex }) {
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') {
        onIndex((index - 1 + items.length) % items.length);
      }

      if (e.key === 'Tab') {
        const buttons = [...document.querySelectorAll('.lightbox button')];
        const i = buttons.indexOf(document.activeElement);

        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!e.shiftKey && i === buttons.length - 1) {
          e.preventDefault();
          buttons[0].focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length]);

  if (!item) return null;

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="lightbox-inner"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={item.id}
          src={IMG[item.image] || item.image}
          alt={item.alt}
        />

        <div className="lightbox-cap">
          <span className="eyebrow">
            {item.cat} · {index + 1} / {items.length}
          </span>
          <p className="lightbox-title">{item.title}</p>
          <p>{item.text}</p>
        </div>

        <div className="lightbox-ctrl">
          <button
            onClick={() =>
              onIndex((index - 1 + items.length) % items.length)
            }
            aria-label="Previous image"
          >
            ←
          </button>

          <button
            onClick={() => onIndex((index + 1) % items.length)}
            aria-label="Next image"
          >
            →
          </button>
        </div>

        <button
          ref={closeRef}
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close image view"
        >
          ×
        </button>
      </div>
    </div>,
    document.body
  );
}
