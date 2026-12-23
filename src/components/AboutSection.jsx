import React, { memo } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { withBaseUrl } from '../utils/cmsSync';

export const AboutSection = memo(function AboutSection() {
  const { data, openCv } = usePortfolio();
  const p = data.personal || {};
  const a = data.about || {};
  const projects = data.projects || [];

  return (
    <section id="about" className="content-section">
      <div className="container">
        <div className="about-feature-card reveal-init">
          <div className="about-portrait-col">
            <div className="about-blob-accent" aria-hidden="true" />
            <svg className="about-doodle-left" viewBox="0 0 28 38" fill="none" aria-hidden="true">
              <path d="M22 6C14 8 10 14 14 18C18 22 9 27 4 32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <div className="about-portrait-frame">
              <img
                src={p.portraitImage || withBaseUrl('assets/me.jpg')}
                alt={`${p.name} portrait`}
                className="about-portrait-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <svg className="about-doodle-right" viewBox="0 0 26 42" fill="none" aria-hidden="true">
              <path d="M5 10L18 4M7 21L22 20M6 31L18 37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>

          <div className="about-content-col">
            <div className="about-eyebrow-row">
              <span className="about-eyebrow-pill">ABOUT ME</span>
              <span className="about-eyebrow-line" aria-hidden="true" />
            </div>
            <h2 className="about-feature-title">{a.heading}</h2>
            {(a.paragraphs || []).map((para, idx) => (
              <p key={idx} className={idx === 0 ? 'about-lead-p' : 'about-sub-p'}>{para}</p>
            ))}

            <div className="about-btn-wrap">
              <button type="button" className="btn-dark-pill about-resume-btn" id="aboutDownloadResumeBtn" onClick={openCv}>
                <span>Download Resume</span>
                <span className="btn-icon"><Icon name="downloadArrow" /></span>
              </button>
              <div className="about-script-note" aria-hidden="true">
                <span className="about-script-text">Get to know me!</span>
                <svg className="about-script-arrow" viewBox="0 0 48 28" fill="none">
                  <path d="M44 4C31 6 19 14 7 22M13 13L5 23L16 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <div className="about-stats-panel">
            <div className="about-stat-row">
              <div className="about-stat-circle tone-sand"><Icon name="checkCircle" /></div>
              <div className="about-stat-meta">
                <div className="about-stat-val">{projects.length}+</div>
                <div className="about-stat-lbl">Projects Completed</div>
              </div>
            </div>

            <div className="about-stat-row">
              <div className="about-stat-circle tone-cream"><Icon name="award" /></div>
              <div className="about-stat-meta">
                <div className="about-stat-val">{p.happyClients || '15+'}</div>
                <div className="about-stat-lbl">Happy Clients</div>
              </div>
            </div>

            <div className="about-stat-row">
              <div className="about-stat-circle tone-bronze"><Icon name="briefcase" /></div>
              <div className="about-stat-meta">
                <div className="about-stat-val">{p.yearsExperience || '2+'}</div>
                <div className="about-stat-lbl">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
