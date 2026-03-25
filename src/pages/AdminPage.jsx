import { useState } from 'react';
import { menuItems } from '../data/menu';
import { restaurantInfo } from '../data/index';
import './AdminPage.css';

export default function AdminPage() {
  const [auth,    setAuth]    = useState(false);
  const [pw,      setPw]      = useState('');
  const [pwError, setPwError] = useState(false);
  const [tab,     setTab]     = useState('overview');
  const [search,  setSearch]  = useState('');

  const login = (e) => {
    e.preventDefault();
    if (pw === restaurantInfo.adminPassword) { setAuth(true); setPwError(false); }
    else { setPwError(true); setPw(''); }
  };

  if (!auth) return (
    <div className="admin-login">
      <div className="login-card">
        <div className="login-logo">
          <span className="logo-script">The</span>
          <span className="logo-main">Eva Experience</span>
        </div>
        <h2>Admin Access</h2>
        <form onSubmit={login} className="login-form">
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" value={pw} onChange={e => { setPw(e.target.value); setPwError(false); }} className={`form-input${pwError ? ' error' : ''}`} placeholder="Enter admin password" autoFocus />
            {pwError && <span className="form-error"><i className="fas fa-exclamation-circle" /> Incorrect password</span>}
          </div>
          <button type="submit" className="btn btn-amber login-btn">
            <i className="fas fa-lock-open" /> Sign In
          </button>
        </form>
        <p className="login-hint">Hint: amber2025</p>
      </div>
    </div>
  );

  const TABS = [
    { id: 'overview',  label: 'Overview',     icon: 'fas fa-chart-line' },
    { id: 'menu',      label: 'Menu Items',   icon: 'fas fa-utensils' },
    { id: 'reservations', label:'Reservations', icon:'fas fa-calendar' },
    { id: 'settings',  label: 'Settings',     icon: 'fas fa-cog' },
  ];

  // Fake stats
  const STATS = [
    { label: 'Total Menu Items', value: menuItems.length, icon: 'fas fa-utensils', color: 'var(--amber)' },
    { label: 'Menu Categories',  value: 6,                icon: 'fas fa-tags',     color: 'var(--rust)'  },
    { label: 'Items Available',  value: menuItems.filter(i=>i.available).length, icon: 'fas fa-check-circle', color: '#2D7A4F' },
    { label: 'Popular Dishes',   value: menuItems.filter(i=>i.tags.includes('popular')).length, icon: 'fas fa-fire', color: '#E55722' },
  ];

  const filteredMenu = menuItems.filter(i =>
    !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span className="logo-script">The</span>
          <span className="logo-main">Admin</span>
        </div>
        <nav className="admin-nav">
          {TABS.map(t => (
            <button key={t.id} className={`admin-nav-btn${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>
              <i className={t.icon} />
              {t.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={() => setAuth(false)}>
          <i className="fas fa-sign-out-alt" /> Sign Out
        </button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-heading">{TABS.find(t => t.id === tab)?.label}</h1>
            <p className="admin-subheading">The Eva Experience — Management Console</p>
          </div>
        </header>

        {tab === 'overview' && (
          <div className="admin-content">
            <div className="admin-stats">
              {STATS.map(s => (
                <div key={s.label} className="admin-stat-card">
                  <div className="asc-icon" style={{ background: s.color + '18', color: s.color }}><i className={s.icon} /></div>
                  <div>
                    <div className="asc-value">{s.value}</div>
                    <div className="asc-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="admin-info-panel">
              <h3>Restaurant Info</h3>
              <div className="admin-info-grid">
                {[
                  ['Name',    restaurantInfo.name],
                  ['Phone',   restaurantInfo.phone],
                  ['Email',   restaurantInfo.email],
                  ['Address', restaurantInfo.address],
                ].map(([k, v]) => (
                  <div key={k} className="admin-info-row"><strong>{k}</strong><span>{v}</span></div>
                ))}
              </div>
              <h3 style={{ marginTop: 28 }}>Opening Hours</h3>
              {restaurantInfo.hours.map(h => (
                <div key={h.day} className="admin-info-row"><strong>{h.day}</strong><span>{h.time}</span></div>
              ))}
            </div>
          </div>
        )}

        {tab === 'menu' && (
          <div className="admin-content">
            <div className="admin-toolbar">
              <div className="search-wrap" style={{ maxWidth: 320 }}>
                <i className="fas fa-search" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..." className="form-input search-input" />
              </div>
              <span className="admin-count">{filteredMenu.length} items</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th><th>Name</th><th>Category</th>
                    <th>Price (GHS)</th><th>Tags</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMenu.map(item => (
                    <tr key={item.id}>
                      <td><img src={item.image} alt={item.name} className="admin-item-img" /></td>
                      <td><span className="admin-item-name">{item.name}</span></td>
                      <td><span className="admin-cat-badge">{item.category}</span></td>
                      <td><strong>{item.price}</strong></td>
                      <td>
                        <div className="admin-tags">
                          {item.tags.map(t => <span key={t} className={`tag tag--${t}`}>{t === 'gf' ? 'GF' : t}</span>)}
                        </div>
                      </td>
                      <td>
                        <span className={`admin-status ${item.available ? 'available' : 'unavailable'}`}>
                          <i className={`fas fa-circle`} />
                          {item.available ? 'Available' : 'Unavailable'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'reservations' && (
          <div className="admin-content">
            <div className="admin-empty-state">
              <i className="fas fa-calendar-alt" />
              <h3>Reservation Management</h3>
              <p>Reservations are currently sent via WhatsApp. A full booking management system with database integration can be added when a backend is connected.</p>
              <a href={`https://wa.me/${restaurantInfo.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-amber">
                <i className="fab fa-whatsapp" /> Open WhatsApp
              </a>
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="admin-content">
            <div className="admin-settings">
              <h3>Restaurant Settings</h3>
              <p className="settings-note">
                <i className="fas fa-info-circle" /> Settings are managed in <code>src/data/index.js</code>. Connect a backend or CMS to enable live editing.
              </p>
              <div className="settings-grid">
                {[
                  { label: 'Restaurant Name', value: restaurantInfo.name },
                  { label: 'Phone', value: restaurantInfo.phone },
                  { label: 'Email', value: restaurantInfo.email },
                  { label: 'Address', value: restaurantInfo.address },
                ].map(s => (
                  <div key={s.label} className="form-group">
                    <label className="form-label">{s.label}</label>
                    <input defaultValue={s.value} className="form-input" readOnly />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
