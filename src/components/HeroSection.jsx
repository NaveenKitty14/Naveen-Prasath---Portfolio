import React, { memo, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const HeroSection = memo(function HeroSection() {
  const { data } = usePortfolio();
  const p = data.personal || {};

  const scrollToSection = useCallback((e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const firstWord = p.shortName || 'Naveen';
  const restName = (p.name || 'Naveen Prasath').replace(`${firstWord} `, '');
  const bioParts = (p.heroBio || p.bio || '').split(/\n{2,}/).filter(Boolean);

  return (
    <section id="home" className="hero-showcase-section">
      <div className="hero-editorial-shell">
        <div className="hero-canvas-frame hero-portrait-canvas">
          <div className="hero-split-grid">
            <div className="hero-editorial-content reveal-init reveal-visible">
              <div className="hero-availability-pill">
                <span className="avail-bolt-icon"><Icon name="bolt" /></span>
                <span>AVAILABLE FOR WORLDWIDE PROJECTS</span>
              </div>
              <div className="hero-body-content">
                <div className="hero-eyebrow">HELLO, I&apos;M</div>
              <h1 className="hero-main-name">
                {firstWord} <span className="hero-accent-word">{restName}</span>
              </h1>

              <div className="hero-role-divider">
                <span className="role-line" />
                <span className="role-text" id="heroRoleRotator">{p.title}</span>
                <span className="role-line" />
              </div>

              <div className="hero-bio-stack">
                {bioParts.map((part, idx) => (
                  <p key={idx} className="hero-lead-bio">{part.trim()}</p>
                ))}
              </div>

              <div className="hero-cta-social-row">
                <div className="hero-cta-pills">
                  <a
                    href="#projects"
                    className="btn-dark-pill"
                    onClick={(e) => scrollToSection(e, 'projects')}
                  >
                    <span>Explore My Work</span>
                    <span className="btn-icon"><Icon name="arrowRight" /></span>
                  </a>

                  <div className="hero-status-pill">
                    <span className="status-pill-dot" />
                    <span>Open to freelance &amp; full-time</span>
                  </div>
                </div>

                <div className="hero-social-circles" aria-label="Social links">
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="hero-social-circle" title="LinkedIn" aria-label="LinkedIn">
                    <Icon name="linkedin" />
                  </a>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="hero-social-circle" title="GitHub" aria-label="GitHub">
                    <Icon name="github" />
                  </a>
                  <a href="https://wa.me/919994544211" target="_blank" rel="noopener noreferrer" className="hero-social-circle" title="WhatsApp" aria-label="WhatsApp">
                    <Icon name="whatsapp" />
                  </a>
                  <a href={`mailto:${p.email}`} className="hero-social-circle" title="Email" aria-label="Email">
                    <Icon name="email" />
                  </a>
                </div>
              </div>
              </div>
            </div>

            <div className="hero-portrait-stage hero-ribbon-stage">
              <div className="hero-ribbon-canvas">
                <div className="hero-ribbon-glow" aria-hidden="true" />

                {p.heroPortraitImage && (
                  <div className="hero-portrait-frame-wrap">
                    <div className="hero-portrait-frame-backdrop" aria-hidden="true" />
                    <div className="hero-portrait-frame">
                      <img
                        src={p.heroPortraitImage}
                        alt={p.name}
                        className="hero-cutout-portrait"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                      />
                    </div>
                  </div>
                )}

                <div className="hero-float-code" aria-hidden="true">
                  <div className="code-card-dots">
                    <span className="dot-copper" />
                    <span className="dot-sand" />
                    <span className="dot-muted" />
                  </div>
                  <div className="code-card-lines">
                    <div className="code-row"><span className="tok-gold w-26" /><span className="tok-ivory w-44" /></div>
                    <div className="code-row indent-1"><span className="tok-sand w-34" /><span className="tok-ivory w-30" /></div>
                    <div className="code-row indent-2"><span className="tok-ivory w-52" /><span className="tok-gold w-22" /></div>
                    <div className="code-row indent-2"><span className="tok-gold w-40" /><span className="tok-sand w-28" /></div>
                    <div className="code-row indent-1"><span className="tok-ivory w-46" /></div>
                    <div className="code-row"><span className="tok-sand w-24" /></div>
                  </div>
                </div>

                <div className="hero-ribbon-script" aria-hidden="true">
                  <span>Dream,</span>
                  <span>Design,</span>
                  <span>Create</span>
                </div>

                <div className="hero-ribbon-tags" aria-label="Core disciplines">
                  <a href="#skills" className="hero-tag-pill" onClick={(e) => scrollToSection(e, 'skills')}>UI/UX</a>
                  <a href="#skills" className="hero-tag-pill" onClick={(e) => scrollToSection(e, 'skills')}>WebGL</a>
                  <a href="#services" className="hero-tag-pill" onClick={(e) => scrollToSection(e, 'services')}>Creative Direction</a>
                  <a href="#projects" className="hero-tag-pill" onClick={(e) => scrollToSection(e, 'projects')}>Front-End</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
