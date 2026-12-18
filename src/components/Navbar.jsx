import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'profits', label: 'Profits Proof' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'goals', label: 'Goals' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeId = 'home', onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (onNavigate) onNavigate(id);
  };

  return (
    <>
      <header className={`navbar ${activeId !== 'home' ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <div className="navbar-cluster">
            <a href="#home" className="brand-logo" onClick={(e) => handleNavClick(e, 'home')} aria-label="Akash Home">
              <span className="brand-icon" aria-hidden="true">
                A
              </span>
            </a>

            <nav aria-label="Primary Navigation">
              <ul className="nav-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link ${activeId === item.id ? 'active' : ''}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeId === item.id ? 'active' : ''}
            onClick={(e) => handleNavClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
