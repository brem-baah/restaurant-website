import { useState, useMemo, useEffect } from 'react';
import { menuItems, CATEGORIES, DIETARY_TAGS } from '../data/menu';
import { useCart } from '../context/CartContext';
import './MenuPage.css';

function useReveal(deps = []) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { 
        if (e.isIntersecting) { 
          e.target.classList.add('visible'); 
          obs.unobserve(e.target); 
        } 
      }),
      { threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (!el.classList.contains('visible')) {
          obs.observe(el);
        }
      });
    }, 150);

    return () => {
      clearTimeout(timer);
      obs.disconnect();
    };
  }, deps);
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTags, setActiveTags]         = useState([]);
  const [search, setSearch]                 = useState('');
  const { addItem } = useCart();

  const toggleTag = (tag) => setActiveTags(prev =>
    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
  );

  const filtered = useMemo(() => {
    return menuItems.filter(item => {
      const matchCat  = activeCategory === 'All' || item.category === activeCategory;
      const matchTags = activeTags.length === 0 || activeTags.every(t => item.tags.includes(t));
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchTags && matchSearch && item.available;
    });
  }, [activeCategory, activeTags, search]);

  useReveal([filtered]);

  // Group by category for display
  const grouped = useMemo(() => {
    if (activeCategory !== 'All') return { [activeCategory]: filtered };
    return CATEGORIES.slice(1).reduce((acc, cat) => {
      const items = filtered.filter(i => i.category === cat);
      if (items.length) acc[cat] = items;
      return acc;
    }, {});
  }, [filtered, activeCategory]);

  return (
    <div className="menu-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Contemporary African & Continental</span>
          <h1 className="section-title" style={{ color: 'var(--white)' }}>Our <em>Menu</em></h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 520, margin: '12px auto 0' }}>
            All prices in Ghana Cedis (GHS). Dishes subject to seasonal availability.
          </p>
        </div>
      </div>

      <div className="menu-layout">
        {/* Sidebar filters */}
        <aside className="menu-sidebar">
          <div className="sidebar-section">
            <h4 className="sidebar-title">Search</h4>
            <div className="search-wrap">
              <i className="fas fa-search" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-input search-input"
              />
            </div>
          </div>

          <div className="sidebar-section">
            <h4 className="sidebar-title">Category</h4>
            <ul className="category-list">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button
                    className={`category-btn${activeCategory === cat ? ' active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                    <span className="cat-count">
                      {cat === 'All' ? menuItems.filter(i => i.available).length
                        : menuItems.filter(i => i.category === cat && i.available).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <h4 className="sidebar-title">Dietary</h4>
            <div className="tag-filters">
              {Object.entries(DIETARY_TAGS).filter(([k]) => ['vegan','spicy','gf'].includes(k)).map(([key, info]) => (
                <button
                  key={key}
                  className={`tag tag--${key}${activeTags.includes(key) ? ' selected' : ''}`}
                  onClick={() => toggleTag(key)}
                >
                  {info.label}
                  {activeTags.includes(key) && <i className="fas fa-check" style={{ marginLeft: 4 }} />}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-key">
            <h4 className="sidebar-title">Key</h4>
            {Object.entries(DIETARY_TAGS).map(([key, info]) => (
              <div key={key} className="key-item">
                <span className={`tag tag--${key}`}>{info.label}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Menu content */}
        <main className="menu-content">
          {filtered.length === 0 ? (
            <div className="no-results">
              <i className="fas fa-search" />
              <p>No dishes match your search</p>
              <button className="btn btn-outline" onClick={() => { setSearch(''); setActiveTags([]); setActiveCategory('All'); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="menu-category-section">
                <div className="category-header">
                  <h2 className="category-name">{category}</h2>
                  <div className="category-line" />
                </div>
                <div className="menu-items-grid">
                  {items.map((item, i) => (
                    <div key={item.id} className={`menu-item-card reveal reveal-delay-${(i % 4) + 1}`}>
                      <div className="menu-item-img">
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <div className="menu-item-overlay">
                          <button className="quick-add" onClick={() => addItem(item)}>
                            <i className="fas fa-plus" /> Add to Order
                          </button>
                        </div>
                      </div>
                      <div className="menu-item-body">
                        <div className="menu-item-header">
                          <h3 className="menu-item-name">{item.name}</h3>
                          <span className="menu-item-price">GHS {item.price}</span>
                        </div>
                        <p className="menu-item-desc">{item.description}</p>
                        <div className="menu-item-footer">
                          <div className="menu-item-tags">
                            {item.tags.map(t => (
                              <span key={t} className={`tag tag--${t}`}>
                                {t === 'gf' ? 'GF' : t.charAt(0).toUpperCase() + t.slice(1)}
                              </span>
                            ))}
                          </div>
                          <button className="btn-icon" onClick={() => addItem(item)}>
                            <i className="fas fa-shopping-bag" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
}
