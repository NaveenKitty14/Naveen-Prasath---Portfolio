import React, { memo } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const CvModal = memo(function CvModal() {
  const { data, cvOpen, closeCv } = usePortfolio();
  const p = data.personal || {};

  return (
    <div
      id="cvPreviewModal"
      className={`glass-modal-backdrop${cvOpen ? ' is-open' : ''}`}
      aria-hidden={!cvOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCv();
      }}
    >
      {cvOpen && (
        <div className="glass-modal-dialog cv-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="cvModalTitle">
          <div className="cv-modal-toolbar no-print">
            <div className="cv-toolbar-title" id="cvModalTitle">Curriculum Vitae · {p.name}</div>
            <div className="cv-toolbar-actions">
              <button type="button" className="btn-dark-pill cv-print-btn" id="printCvBtn" onClick={() => window.print()}>
                <span className="btn-icon"><Icon name="printer" /></span>
                <span>Print / Save PDF</span>
              </button>
              <a
                href={`mailto:${p.email}?subject=${encodeURIComponent(`Resume Request - ${p.name}`)}`}
                className="btn-glass-pill"
              >
                <span>Email Request</span>
                <span className="btn-icon"><Icon name="arrowUpRight" /></span>
              </a>
              <button
                type="button"
                className="glass-modal-close cv-close-btn"
                id="closeCvModalBtn"
                aria-label="Close CV preview"
                onClick={closeCv}
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          <div className="cv-sheet" id="cvPrintableSheet">
            <div className="cv-sheet-header">
              <div>
                <h1 className="cv-name">{p.name}</h1>
                <p className="cv-role">{p.title}</p>
              </div>
              <div className="cv-contact-meta">
                <div>{p.location}</div>
                <div>{p.email}</div>
                <div>{(p.phones || []).join(' / ')}</div>
                <div>{p.linkedin}</div>
              </div>
            </div>

            <div className="cv-section">
              <h2>Profile Summary</h2>
              <p>{p.bio}</p>
            </div>

            <div className="cv-section">
              <h2>Work Experience</h2>
              {(data.workExperience || []).map((job, idx) => (
                <div key={job.id || idx} className="cv-entry">
                  <div className="cv-entry-head">
                    <strong>{job.role} — {job.company}</strong>
                    <span>{job.period}</span>
                  </div>
                  <ul>
                    {(job.highlights || []).map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="cv-two-col">
              <div className="cv-section">
                <h2>Education</h2>
                {(data.education || []).map((ed, idx) => (
                  <div key={ed.id || idx} className="cv-entry">
                    <div className="cv-entry-head">
                      <strong>{ed.degree}</strong>
                      <span>{ed.period}</span>
                    </div>
                    <div className="cv-subline">{ed.institution} · {ed.grade}</div>
                  </div>
                ))}
              </div>
              <div className="cv-section">
                <h2>Leadership</h2>
                {(data.leadership || []).map((lead, idx) => (
                  <div key={lead.id || idx} className="cv-entry">
                    <div className="cv-entry-head">
                      <strong>{lead.role}</strong>
                      <span>{lead.period}</span>
                    </div>
                    <div className="cv-subline">{lead.organization}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-section">
              <h2>Core Skills &amp; Tools</h2>
              <div className="cv-skills-grid">
                {(data.skills || []).map((cat, idx) => (
                  <div key={cat.category || idx} className="cv-skill-row">
                    <strong>{cat.category}:</strong>{' '}
                    <span>{(cat.items || []).map((i) => i.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default CvModal;
