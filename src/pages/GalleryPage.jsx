import { useState, useEffect, useCallback } from 'react';
import { galleryImages } from '../data/index';
import './GalleryPage.css';

const GALLERY_CATS = ['All', 'Food', 'Interior', 'Drinks', 'Events'];

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    setTimeout(() => document.querySelectorAll('.reveal').forEach(el => obs.observe(el)), 80);
    return () => obs.disconnect();
  }, []);
}

export default function GalleryPage() {
  const [filter, setFilter]       = useState('All');
  const [lightbox, setLightbox]   = useState(null); // index
  const [animKey, setAnimKey]     = useState(0);
  useReveal();

  const filtered = filter === 'All' ? galleryImages : galleryImages.filter(i => i.category === filter);

  const open  = (idx) => { setLightbox(idx); setAnimKey(k => k + 1); document.body.style.overflow = 'hidden'; };
  const close = useCallback(() => { setLightbox(null); document.body.style.overflow = ''; }, []);
  const next  = useCallback(() => { setLightbox(i => (i + 1) % filtered.length); setAnimKey(k => k + 1); }, [filtered.length]);
  const prev  = useCallback(() => { setLightbox(i => (i - 1 + filtered.length) % filtered.length); setAnimKey(k => k + 1); }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const h = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [lightbox, close, next, prev]);

  return (
    <div className="gallery-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Visual Story</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Our <em>Gallery</em></h1>
        </div>
      </div>

      <div className="container">
        {/* Filter */}
        <div className="gallery-filters reveal">
          {GALLERY_CATS.map(cat => (
            <button
              key={cat}
              className={`gallery-filter-btn${filter === cat ? ' active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="gallery-grid">
          {filtered.map((img, i) => (
            <div
              key={img.id}
              className={`gallery-item reveal reveal-delay-${(i % 4) + 1}`}
              onClick={() => open(i)}
            >
              <img src={img.src} alt={img.caption} loading="lazy" />
              <div className="gallery-item-overlay">
                <span className="gallery-item-cat">{img.category}</span>
                <span className="gallery-item-caption">{img.caption}</span>
                <i className="fas fa-expand" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lb-wrap" onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <button className="lb-x" onClick={close}><i className="fas fa-times" /></button>
          <button className="lb-nav lb-nav-prev" onClick={prev}><span /></button>

          <div className="lb-stage">
            <img key={animKey} src={filtered[lightbox].src} alt={filtered[lightbox].caption} className="lb-main" />
            <div className="lb-caption">
              <span>{filtered[lightbox].caption}</span>
              <span className="lb-counter">{lightbox + 1} / {filtered.length}</span>
            </div>
          </div>

          <button className="lb-nav lb-nav-next" onClick={next}><span /></button>

          {/* Strip */}
          <div className="lb-strip">
            {filtered.map((img, i) => (
              <div
                key={img.id}
                className={`lb-strip-item${i === lightbox ? ' active' : ''}`}
                onClick={() => { setLightbox(i); setAnimKey(k => k + 1); }}
              >
                <img src={img.src} alt={img.caption} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
