import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const LINKS = [
  { to: '/',           label: 'Home'        },
  { to: '/menu',       label: 'Menu'        },
  { to: '/reservation',label: 'Reservations'},
  { to: '/about',      label: 'About'       },
  { to: '/gallery',    label: 'Gallery'     },
  { to: '/promotions', label: 'Offers'      },
  { to: '/contact',    label: 'Contact'     },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const { totalItems, setDrawerOpen } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <nav className={`navbar ${isTransparent ? 'transparent' : 'solid'}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="logo-script">The</span>
            <span className="logo-main">Eva Experience</span>
          </Link>

          {/* Desktop links */}
          <ul className="nav-links">
            {LINKS.map(l => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar-actions">
            <button
              className="cart-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Cart — ${totalItems} items`}
            >
              <i className="fas fa-shopping-bag" />
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems > 9 ? '9+' : totalItems}</span>
              )}
            </button>

            <Link to="/reservation" className="btn btn-primary btn-reserve">
              Reserve
            </Link>

            {/* Hamburger */}
            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <ul>
          {LINKS.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/reservation" className="btn btn-amber mobile-reserve" onClick={() => setMenuOpen(false)}>
          <i className="fas fa-calendar" /> Reserve a Table
        </Link>
      </div>

      {/* Overlay */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
}
