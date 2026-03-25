import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { menuItems, featuredItems } from '../data/menu';
import { reviews, promotions } from '../data/index';
import { useCart } from '../context/CartContext';
import './Home.css';

// ── Scroll reveal hook ────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Stars ─────────────────────────────────────────────────────
function Stars({ n }) {
  return <div className="stars">{Array.from({ length: 5 }, (_, i) => (
    <i key={i} className={`fas fa-star ${i < n ? 'filled' : ''}`} />
  ))}</div>;
}

export default function Home() {
  const heroTextRef = useRef(null);
  const { addItem } = useCart();
  const [activeReview, setActiveReview] = useState(0);

  useReveal();

  // Hero parallax fade
  useEffect(() => {
    const onScroll = () => {
      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = Math.max(0, 1 - window.scrollY / 400);
        heroTextRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-advance reviews
  useEffect(() => {
    const t = setInterval(() => setActiveReview(i => (i + 1) % reviews.slice(0, 3).length), 5000);
    return () => clearInterval(t);
  }, []);

  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="home">

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div ref={heroTextRef} className="hero-content">
          <span className="section-label">Fine Dining · Akim Oda, Ghana</span>
          <h1 className="hero-title">
            <em>Where</em> Tradition<br />Meets Indulgence
          </h1>
          <div className="hero-divider" />
          <p className="hero-sub">
            Contemporary African &amp; Continental cuisine crafted<br />
            with the finest local ingredients
          </p>
          <div className="hero-actions">
            <Link to="/reservation" className="btn btn-amber">
              <i className="fas fa-calendar" /> Reserve a Table
            </Link>
            <Link to="/menu" className="btn btn-ghost">
              <i className="fas fa-utensils" /> View Menu
            </Link>
          </div>
        </div>
        <button className="hero-scroll" onClick={() => scroll('about-preview')}>
          <i className="fas fa-chevron-down" />
        </button>
      </section>

      {/* ══ ABOUT STRIP ═══════════════════════════════════════ */}
      <section id="about-preview" className="about-strip">
        <div className="container">
          <div className="about-strip-grid">
            <div className="reveal">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">A <em>Taste</em> of<br />Home, Elevated</h2>
              <div className="divider" />
              <p className="section-subtitle">
                Born from a deep love of Ghanaian culinary heritage, The Eva Experience blends
                the bold, warming flavours of West Africa with the precision of continental
                technique. Every dish is a conversation between tradition and modernity.
              </p>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: 28 }}>
                <i className="fas fa-arrow-right" /> Our Full Story
              </Link>
            </div>
            <div className="about-strip-images reveal reveal-delay-2">
              <div className="about-img-main">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80" alt="Restaurant interior" />
              </div>
              <div className="about-img-accent">
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" alt="Food" />
              </div>
              <div className="about-stats">
                {[['2018', 'Est.'], ['15+', 'Awards'], ['200+', 'Dishes']].map(([num, label]) => (
                  <div key={label} className="stat">
                    <span className="stat-num">{num}</span>
                    <span className="stat-label">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURED DISHES ═══════════════════════════════════ */}
      <section className="featured-section section">
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Signature Creations</span>
            <h2 className="section-title">Dishes Our Guests <em>Love</em></h2>
          </div>
          <div className="featured-grid">
            {featuredItems.map((item, i) => (
              <div
                key={item.id}
                className={`featured-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <div className="featured-card-img">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <div className="featured-card-overlay">
                    <button className="add-to-cart-btn" onClick={() => addItem(item)}>
                      <i className="fas fa-plus" /> Add to Order
                    </button>
                  </div>
                  <div className="featured-card-tags">
                    {item.tags.slice(0, 2).map(t => (
                      <span key={t} className={`tag tag--${t}`}>{t === 'gf' ? 'GF' : t.charAt(0).toUpperCase() + t.slice(1)}</span>
                    ))}
                  </div>
                </div>
                <div className="featured-card-body">
                  <span className="card-category">{item.category}</span>
                  <h3 className="card-name">{item.name}</h3>
                  <p className="card-desc">{item.description}</p>
                  <div className="card-footer">
                    <span className="card-price">GHS {item.price}</span>
                    <button className="btn-icon" onClick={() => addItem(item)}>
                      <i className="fas fa-shopping-bag" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/menu" className="btn btn-outline">
              <i className="fas fa-utensils" /> Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ══ PARALLAX BANNER ═══════════════════════════════════ */}
      <section className="parallax-banner">
        <div className="parallax-bg" />
        <div className="parallax-overlay" />
        <div className="parallax-content reveal">
          <span className="section-label" style={{ color: 'var(--amber-light)' }}>Chef's Table Experience</span>
          <h2 className="parallax-title">The Perfect <em>Blend</em></h2>
          <p className="parallax-sub">Book our exclusive Friday Chef's Table — 7 courses, curated drinks, tableside preparation</p>
          <Link to="/reservation" className="btn btn-amber">Reserve the Experience</Link>
        </div>
      </section>

      {/* ══ PROMOTIONS STRIP ══════════════════════════════════ */}
      <section className="promos-section section">
        <div className="container">
          <div className="section-header reveal" style={{ marginBottom: 48 }}>
            <span className="section-label">Current Offers</span>
            <h2 className="section-title">Events &amp; <em>Specials</em></h2>
          </div>
          <div className="promos-grid">
            {promotions.slice(0, 3).map((promo, i) => (
              <div key={promo.id} className={`promo-card reveal reveal-delay-${i + 1}`}>
                <div className="promo-img">
                  <img src={promo.image} alt={promo.title} />
                  <span className="promo-badge">{promo.badge}</span>
                </div>
                <div className="promo-body">
                  <span className="promo-subtitle">{promo.subtitle}</span>
                  <h3 className="promo-title">{promo.title}</h3>
                  <p className="promo-price">{promo.price}</p>
                  <Link to="/promotions" className="btn btn-primary promo-cta">{promo.cta}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REVIEWS ═══════════════════════════════════════════ */}
      <section className="reviews-section section" style={{ background: 'var(--espresso)' }}>
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ color: 'var(--amber-light)' }}>What Our Guests Say</span>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>Stories of <em>Delight</em></h2>
          </div>
          <div className="reviews-carousel">
            {reviews.slice(0, 3).map((review, i) => (
              <div
                key={review.id}
                className={`review-card ${i === activeReview ? 'active' : ''}`}
              >
                <i className="fas fa-quote-left review-quote" />
                <p className="review-text">"{review.text}"</p>
                <Stars n={review.rating} />
                <div className="review-author">
                  <div className="review-avatar">{review.avatar}</div>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{review.source} · {review.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="review-dots">
            {reviews.slice(0, 3).map((_, i) => (
              <button
                key={i}
                className={`review-dot ${i === activeReview ? 'active' : ''}`}
                onClick={() => setActiveReview(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ════════════════════════════════════════ */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner reveal">
            <div>
              <h2 className="cta-title">Ready to Experience <em>The Eva Experience?</em></h2>
              <p className="cta-sub">Join us for an unforgettable dining journey in the heart of Akim Oda</p>
            </div>
            <div className="cta-actions">
              <Link to="/reservation" className="btn btn-amber">
                <i className="fas fa-calendar" /> Book Your Table
              </Link>
              <a href={`tel:${restaurantInfo?.phone}`} className="btn btn-outline">
                <i className="fas fa-phone" /> Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// eslint-disable-next-line no-unused-vars
const restaurantInfo = { phone: '+233 55 886 8522' };
