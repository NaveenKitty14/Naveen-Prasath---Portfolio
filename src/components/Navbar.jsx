import React, { memo, useEffect, useRef, useState, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { href: '#home', target: 'home', icon: 'home', label: 'Home' },
  { href: '#about', target: 'about', icon: 'user', label: 'About' },
  { href: '#skills', target: 'skills', icon: 'code', label: 'Skills' },
  { href: '#experience', target: 'experience', icon: 'briefcase', label: 'Journey' },
  { href: '#projects', target: 'projects', icon: 'folder', label: 'Projects' },
  { href: '#services', target: 'services', icon: 'layers', label: 'Services' },
  { href: '#contact', target: 'contact', icon: 'email', label: 'Contact' }
];

export const Navbar = memo(function Navbar() {
  const { data, openCv } = usePortfolio();
  const p = data.personal || {};
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const scrollPos = scrollY + 180;
      let current = 'home';
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].target);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (top <= scrollPos) {
            current = NAV_ITEMS[i].target;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(evaluateScroll);
    };

    evaluateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (
        drawerOpen &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target) &&
        (!toggleRef.current || !toggleRef.current.contains(e.target))
      ) {
        setDrawerOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleAnchorClick = useCallback((e, targetId) => {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    e.preventDefault();
    setDrawerOpen(false);
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <header className={`always-on-header${isScrolled ? ' is-scrolled' : ''}`} id="mainNavbar">
      <div className="always-on-nav-wrapper">
        <a
          href="#home"
          className="nav-brand-group"
          aria-label={`${p.name || 'Naveen Prasath'} Home`}
          onClick={(e) => handleAnchorClick(e, 'home')}
        >
          <span className="nav-brand-studio">{p.brandStudio || (p.name || '').toUpperCase()}</span>
        </a>

        <nav className="desktop-nav-pill" id="desktopNav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.href}
              className={`nav-pill-item${activeSection === item.target ? ' active' : ''}`}
              data-nav-target={item.target}
              aria-label={item.label}
              onClick={(e) => handleAnchorClick(e, item.target)}
            >
              <span className="nav-pill-ico"><Icon name={item.icon} /></span>
              <span className="nav-pill-label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-action-group">
          <ThemeToggle />
          <button type="button" className="talk-pill-btn" id="openCvModalBtn" onClick={openCv}>
            <span>Download CV</span>
            <span className="talk-download-icon"><Icon name="downloadArrow" /></span>
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="mobile-menu-btn"
            id="mobileMenuToggle"
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            onClick={(e) => {
              e.stopPropagation();
              setDrawerOpen((o) => !o);
            }}
          >
            <Icon name="menu" />
          </button>
        </div>

        <div ref={drawerRef} className={`mobile-nav-drawer${drawerOpen ? ' open' : ''}`} id="mobileDrawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.href}
              className="mobile-nav-link"
              onClick={(e) => handleAnchorClick(e, item.target)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
});
