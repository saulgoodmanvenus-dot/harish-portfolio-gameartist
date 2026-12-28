import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import LazyImage from './LazyImage';

const preloaded = new Set();

function preloadImage(src) {
  if (!src || preloaded.has(src)) return;
  preloaded.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

export default function ImageGallery({ images, cols = 3 }) {
  const [lightboxImage, setLightboxImage] = useState(null);

  const closeLightbox = useCallback(() => setLightboxImage(null), []);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImage, closeLightbox]);

  return (
    <>
      <div className={`image-gallery ${cols === 2 ? 'cols-2' : ''}`}>
        {images.map((img, index) => {
          const fullSrc = img.full || img.thumb;
          return (
            <div
              key={index}
              className="gallery-item"
              onMouseEnter={() => preloadImage(fullSrc)}
              onTouchStart={() => preloadImage(fullSrc)}
              onClick={() => setLightboxImage(fullSrc)}
            >
              <LazyImage
                src={img.thumb}
                alt={img.alt || `Gallery thumbnail ${index + 1}`}
              />
            </div>
          );
        })}
      </div>

      {lightboxImage &&
        createPortal(
          <div
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image lightbox"
            >
              ✕
            </button>
            <img
              src={lightboxImage}
              alt="Full size view"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </>
  );
}
