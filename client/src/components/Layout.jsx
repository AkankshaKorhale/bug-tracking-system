import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';

const links = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/bugs', label: 'All bugs', icon: 'bug', end: false },
  { to: '/report', label: 'Report a bug', icon: 'plus', end: false },
];

export function Logo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bt-logo" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#bt-logo)" />
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 11.5l1.6 2M24 11.5l-1.6 2" />
        <path d="M15 17.5a5 5 0 015-4.5 5 5 0 015 4.5v4a5 5 0 01-10 0z" />
        <path d="M20 17v10M11.5 19h3.5M25 19h3.5M11.5 24.5h3.5M25 24.5h3.5" />
      </g>
    </svg>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [location.pathname]);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Sidebar">
        <div className="sidebar-top">
          <Link to="/" className="brand">
            <Logo />
            <span className="brand-text">
              <span className="brand-name">BugTracker</span>
              <span className="brand-tag">Issue tracking</span>
            </span>
          </Link>
          <button className="icon-btn sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>

        <p className="nav-title">Workspace</p>
        <nav className="nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="nav-link">
              <span className="nav-icon">
                <Icon name={link.icon} size={18} />
              </span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card">
          <span className="sidebar-card-icon">
            <Icon name="sparkle" size={18} />
          </span>
          <strong>Report early</strong>
          <p>Small bugs are easier to fix when they are reported early.</p>
          <Link to="/report" className="btn btn-glass btn-small">
            Report a bug
          </Link>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <div className="main">
        <header className="mobile-bar">
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={22} />
          </button>
          <Link to="/" className="brand brand-dark">
            <Logo size={30} />
            <span className="brand-name">BugTracker</span>
          </Link>
          <Link to="/report" className="icon-btn icon-btn-accent" aria-label="Report a bug">
            <Icon name="plus" size={20} />
          </Link>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
