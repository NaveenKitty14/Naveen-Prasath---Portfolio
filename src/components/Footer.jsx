import React, { memo, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const Footer = memo(function Footer() {
  const { data, openCmd } = usePortfolio();
  const p = data.personal || {};

  const scrollTo = useCallback((e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-title-row">
            <span className="footer-monogram">{p.initials || 'NP'}</span>
            <strong className="footer-copy">© {new Date().getFullYear()} {p.name}. All rights reserved.</strong>
          </div>
          <span className="footer-subtext">Crafted with warm editorial clarity • {p.location}</span>
        </div>
        <div className="footer-links">
          <a href="#home" onClick={(e) => scrollTo(e, 'home')}>Home</a>
          <a href="#about" onClick={(e) => scrollTo(e, 'about')}>About</a>
          <a href="#skills" onClick={(e) => scrollTo(e, 'skills')}>Skills</a>
          <a href="#experience" onClick={(e) => scrollTo(e, 'experience')}>Journey</a>
          <a href="#projects" onClick={(e) => scrollTo(e, 'projects')}>Projects</a>
          <a href="#services" onClick={(e) => scrollTo(e, 'services')}>Services</a>
          <a href="#contact" onClick={(e) => scrollTo(e, 'contact')}>Contact</a>
          <button
            type="button"
            className="footer-shortcut-pill"
            id="openCmdPaletteBtn"
            title="Quick Jump Palette (Ctrl+K)"
            onClick={openCmd}
          >
            <span>Quick Jump</span>
            <kbd>Ctrl+K</kbd>
          </button>
        </div>
        <button
          type="button"
          className="footer-back-to-top"
          id="backToTopBtn"
          aria-label="Scroll to top"
          title="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="btn-icon"><Icon name="arrowUp" /></span>
        </button>
      </div>
    </footer>
  );
});
