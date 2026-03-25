// ── PromotionsPage.jsx ────────────────────────────────────────
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { promotions, reviews } from '../data/index';
import './PromotionsPage.css';

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    setTimeout(() => document.querySelectorAll('.reveal').forEach(el => obs.observe(el)), 80);
    return () => obs.disconnect();
  }, []);
}

function Stars({ n }) {
  return <div className="p-stars">{Array.from({ length: 5 }, (_, i) => <i key={i} className={`fas fa-star${i < n ? ' on' : ''}`} />)}</div>;
}

export function PromotionsPage() {
  useReveal();
  return (
    <div className="promo-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Events & Specials</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Offers &amp; <em>Events</em></h1>
        </div>
      </div>

      <div className="container">
        <div className="promo-full-grid">
          {promotions.map((promo, i) => (
            <div key={promo.id} className={`promo-full-card reveal reveal-delay-${(i % 2) + 1}`}>
              <div className="promo-full-img">
                <img src={promo.image} alt={promo.title} loading="lazy" />
                <span className="promo-full-badge" style={{ background: promo.color }}>{promo.badge}</span>
              </div>
              <div className="promo-full-body">
                <span className="section-label">{promo.subtitle}</span>
                <h2 className="promo-full-title">{promo.title}</h2>
                <div className="divider" />
                <p>{promo.description}</p>
                <div className="promo-full-price">{promo.price}</div>
                {promo.expires && <p className="promo-expires"><i className="fas fa-clock" /> Offer ends: {promo.expires}</p>}
                <Link to="/reservation" className="btn btn-amber promo-full-cta">
                  <i className="fas fa-calendar" /> {promo.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* All reviews */}
        <div className="all-reviews reveal" style={{ marginTop: 80 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="section-label">What Guests Say</span>
            <h2 className="section-title">Guest <em>Reviews</em></h2>
          </div>
          <div className="all-reviews-grid">
            {reviews.map((r, i) => (
              <div key={r.id} className={`review-full-card reveal reveal-delay-${(i % 3) + 1}`}>
                <Stars n={r.rating} />
                <p className="review-full-text">"{r.text}"</p>
                <div className="review-full-meta">
                  <div className="review-avatar-sm">{r.avatar}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <span>{r.source} · {r.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
