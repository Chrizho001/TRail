import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  const [personasOpen, setPersonasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('site-theme') || 'default';
    } catch {
      return 'default';
    }
  });
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  const personasBtnRef = useRef(null);
  const personasMenuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Apply initial theme to documentElement
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    function onDocClick(e) {
      if (
        personasOpen &&
        personasMenuRef.current &&
        !personasMenuRef.current.contains(e.target) &&
        personasBtnRef.current &&
        !personasBtnRef.current.contains(e.target)
      ) {
        setPersonasOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') setPersonasOpen(false);
    }
    function onScroll() {
      setScrolled(window.scrollY > 6);
    }

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, [personasOpen]);

  useEffect(() => {
    function onKey(e) {
      if (!personasOpen) return;
      const items = Array.from(personasMenuRef.current?.querySelectorAll('a,button') || []);
      if (!items.length) return;
      const active = document.activeElement;
      const idx = items.indexOf(active);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = items[Math.min(idx + 1, items.length - 1)];
        next?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = items[Math.max(idx - 1, 0)];
        prev?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [personasOpen]);

  // Smooth in-page scrolling when on home
  function handleHomeClick(e) {
    if (location.pathname === '/') {
      const el = document.getElementById('home');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  function handleHowItWorksClick(e) {
    if (location.pathname === '/') {
      const el = document.getElementById('how');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  // Theme toggle with fade overlay. Toggles between 'default' and 'blue'
  function toggleTheme() {
    if (animating) return;
    setAnimating(true);

    const nextTheme = theme === 'blue' ? 'default' : 'blue';

    // show overlay (fade-in)
    setOverlayVisible(true);

    // after short delay, switch CSS variables on document element
    setTimeout(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('site-theme', nextTheme);
      } catch {}
      setTheme(nextTheme);
    }, 300);

    // hide overlay (fade-out) after the color swap
    setTimeout(() => {
      setOverlayVisible(false);
    }, 820);

    // finish animation flag
    setTimeout(() => setAnimating(false), 1100);
  }

  return (
    <>
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav container">
          <div className="nav-left">
            <div className="logo">
              <Link to="/">
                <img src="/images/trail-logo.png" alt="TRAIL Logo" className="logo-image" />
              </Link>
            </div>
          </div>

          <nav className="nav-center" aria-label="Primary navigation">
            <ul>
              <li>
                <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={handleHomeClick}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/how-it-works"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={handleHowItWorksClick}
                >
                  How It Works
                </NavLink>
              </li>

              <li className="personas-item" ref={personasBtnRef}>
                <button
                  className={`personas-toggle ${personasOpen ? 'open' : ''}`}
                  aria-haspopup="menu"
                  aria-expanded={personasOpen}
                  onClick={() => setPersonasOpen(s => !s)}
                >
                  Personas
                  <span className="caret" aria-hidden>▾</span>
                </button>

                <div
                  className={`personas-menu ${personasOpen ? 'open' : ''}`}
                  role="menu"
                  ref={personasMenuRef}
                  aria-label="Personas"
                >
                  <NavLink
                    to="/for-players"
                    role="menuitem"
                    tabIndex={personasOpen ? 0 : -1}
                    className="personas-link"
                    onClick={() => setPersonasOpen(false)}
                  >
                    For Players
                  </NavLink>

                  <NavLink
                    to="/for-creators"
                    role="menuitem"
                    tabIndex={personasOpen ? 0 : -1}
                    className="personas-link"
                    onClick={() => setPersonasOpen(false)}
                  >
                    For Creators
                  </NavLink>

                  <NavLink
                    to="/for-enterprise"
                    role="menuitem"
                    tabIndex={personasOpen ? 0 : -1}
                    className="personas-link"
                    onClick={() => setPersonasOpen(false)}
                  >
                    For Enterprise
                  </NavLink>
                </div>
              </li>

              <li>
                { }
                <button
                  type="button"
                  className="globe-toggle"
                  onClick={toggleTheme}
                  aria-pressed={theme === 'blue'}
                  title={theme === 'blue' ? 'Switch to default theme' : 'Switch to blue theme'}
                >
                  🌐
                </button>
              </li>
            </ul>
          </nav>

          <div className="nav-right">
            <Link to="/waitlist" className="btn outline">Initiate Waitlist</Link>
            <button className="btn ghost">Talk to Amin</button>

            <Link to="/book-a-pilot" className="btn primary">
              Book a Pilot
            </Link>
          </div>
        </div>
      </header>

      { }
      <div
        className={`theme-fade-overlay ${overlayVisible ? 'visible' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}