import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    setTimeout(() => document.querySelectorAll('.reveal').forEach(el => obs.observe(el)), 80);
    return () => obs.disconnect();
  }, []);
}

const TEAM = [
  { name: 'Chef Ms. Eva Akua Baah', role: 'Executive Chef & Founder', bio: 'With a passion for authentic flavours and culinary excellence, Chef Eva founded The Eva Experience to celebrate the rich heritage of Ghanaian cuisine. Her vision brings the heart of Akim Oda to the global stage through innovative and soul-warming dishes.', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=80' },
  { name: 'Abena Owusu', role: 'Head of Pastry', bio: 'Abena\'s desserts are the perfect finale to any meal. Her Coconut Panna Cotta and Plantain Crème Brûlée have become legendary among Akim Oda\'s food community.', img: 'https://images.unsplash.com/photo-1614758682049-a1cce8e4bfca?w=500&q=80' },
  { name: 'Kweku Boateng', role: 'Sommelier & Bar Manager', bio: 'Kweku curates our cocktail and wine programme with an eye for both local inspiration and international excellence. His Amber Cocktail is the restaurant\'s signature drink.', img: 'https://images.unsplash.com/photo-1574023278404-2ef3d6b5bfaa?w=500&q=80' },
];

const VALUES = [
  { icon: 'fas fa-seedling', title: 'Local First', desc: 'We source 80% of our ingredients from Ghanaian farms and suppliers, ensuring freshness and supporting local agriculture.' },
  { icon: 'fas fa-fire', title: 'Craftsmanship', desc: 'Every dish is prepared with intention. We do not rush — we respect the ingredients and the process that brings them to your table.' },
  { icon: 'fas fa-heart', title: 'Warm Hospitality', desc: 'In Ghana, a guest is family. We treat every person who walks through our door with the warmth our culture is known for.' },
  { icon: 'fas fa-leaf', title: 'Sustainability', desc: 'We minimise waste, compost our organic material, and partner with suppliers who share our commitment to the environment.' },
];

export default function AboutPage() {
  useReveal();
  return (
    <div className="about-page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Our Story</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>
            More Than a <em>Restaurant</em>
          </h1>
        </div>
      </div>

      {/* Story Section */}
      <section className="about-story section">
        <div className="container">
          <div className="about-story-grid">
            <div className="reveal">
              <span className="section-label">Est. 2018</span>
              <h2 className="section-title">A <em>Passion</em> for<br />Ghanaian Cuisine</h2>
              <div className="divider" />
              <p>The Eva Experience began as a dream — to create a space where the bold, warming flavours of West Africa could be celebrated with the precision and elegance of fine dining. Founded in 2018 by Chef Ms. Eva Akua Baah and others, we set out to redefine what Ghanaian food could look and taste like.</p>
              <p style={{ marginTop: 16 }}>What started as a 40-seat intimate dining room in Akim Oda has grown into one of the region's most-loved culinary destinations. We've hosted presidents, diplomats, artists, and everyday families — all united by a love of exceptional food.</p>
              <p style={{ marginTop: 16 }}>Today, our menu is a living document, updated seasonally to reflect what Ghana's farms are producing at their finest. We are deeply proud of where we come from — and we show it in every plate.</p>
            </div>
            <div className="about-story-visual reveal reveal-delay-2">
              <div className="story-img-main">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80" alt="Restaurant" />
              </div>
              <div className="story-img-inset">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" alt="Food" />
              </div>
              <div className="story-award">
                <i className="fas fa-award" />
                <span>Best African Restaurant</span>
                <small>Akim Oda Food Awards 2024</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section" style={{ background: 'var(--espresso)' }}>
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ color: 'var(--amber-light)' }}>What We Stand For</span>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>Our <em>Values</em></h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className={`value-card reveal reveal-delay-${i + 1}`}>
                <div className="value-icon"><i className={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team section">
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">The People Behind the Food</span>
            <h2 className="section-title">Meet the <em>Team</em></h2>
          </div>
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <div key={member.name} className={`team-card reveal reveal-delay-${i + 1}`}>
                <div className="team-img">
                  <img src={member.img} alt={member.name} loading="lazy" />
                </div>
                <div className="team-body">
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta section--sm" style={{ background: 'var(--bone)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="reveal">
            <h2 className="section-title">Come Experience It <em>Yourself</em></h2>
            <p className="section-subtitle" style={{ margin: '16px auto 32px', textAlign: 'center' }}>
              Words can only take you so far. The real story is on the plate.
            </p>
            <Link to="/reservation" className="btn btn-amber">
              <i className="fas fa-calendar" /> Reserve Your Table
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
