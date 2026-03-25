import { useState } from 'react';
import { Link } from 'react-router-dom';
import { restaurantInfo } from '../../data/index';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-script">The</span>
                <span className="logo-main">Eva Experience</span>
              </div>
              <p className="footer-tagline">{restaurantInfo.tagline}</p>
              <p className="footer-desc">{restaurantInfo.description}</p>
              <div className="footer-socials">
                {Object.entries(restaurantInfo.socials).map(([key, url]) => (
                  <a key={key} href={url} target="_blank" rel="noreferrer" className="social-icon">
                    <i className={`fab fa-${key}`} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-col-title">Explore</h4>
              <ul className="footer-links">
                {[
                  ['/', 'Home'],
                  ['/menu', 'Our Menu'],
                  ['/reservation', 'Reservations'],
                  ['/about', 'Our Story'],
                  ['/gallery', 'Gallery'],
                  ['/promotions', 'Offers & Events'],
                  ['/contact', 'Contact Us'],
                ].map(([to, label]) => (
                  <li key={to}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-col-title">Find Us</h4>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <i className="fas fa-map-marker-alt" />
                  <span>{restaurantInfo.address}</span>
                </div>
                <div className="footer-contact-item">
                  <i className="fas fa-phone" />
                  <a href={`tel:${restaurantInfo.phone.replace(/\s/g,'')}`}>{restaurantInfo.phone}</a>
                </div>
                <div className="footer-contact-item">
                  <i className="fas fa-envelope" />
                  <a href={`mailto:${restaurantInfo.email}`}>{restaurantInfo.email}</a>
                </div>
              </div>
              <div className="footer-hours">
                <h5>Opening Hours</h5>
                {restaurantInfo.hours.map(h => (
                  <div key={h.day} className="footer-hour-row">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="footer-col">
              <h4 className="footer-col-title">Stay Updated</h4>
              <p className="footer-newsletter-desc">
                Subscribe for exclusive offers, seasonal menus and events.
              </p>
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="form-input"
                />
                <button type="submit" className="btn btn-amber newsletter-btn">
                  {subscribed ? <><i className="fas fa-check" /> Subscribed!</> : 'Subscribe'}
                </button>
              </form>
              <p className="footer-newsletter-note">No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} The Eva Experience. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/admin">Admin</Link>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
