import React, { memo, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const ServicesSection = memo(function ServicesSection() {
  const { data, setContactDraftMessage, showToast } = usePortfolio();
  const services = data.services || [];

  const triggerInquiry = useCallback((title) => {
    setContactDraftMessage(
      `Hi Naveen,\n\nI'm interested in discussing a ${title} project with you. Here's a quick overview of what I need:\n- Scope / Goal:\n- Timeline:`
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Prepared inquiry for ${title}`);
    setTimeout(() => {
      document.getElementById('formName')?.focus();
    }, 450);
  }, [setContactDraftMessage, showToast]);

  return (
    <section id="services" className="content-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow-text">WHAT I DO</div>
          <h2 className="section-title">Services I Offer</h2>
          <p className="section-desc">Select a service below to start a tailored project conversation.</p>
        </div>

        <div className="services-quad-grid">
          {services.map((srv) => (
            <div
              key={srv.title}
              className="glass-card service-quad-card service-interactive"
              role="button"
              tabIndex={0}
              aria-label={`Inquire about ${srv.title}`}
              onClick={() => triggerInquiry(srv.title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerInquiry(srv.title);
                }
              }}
            >
              <div className={`service-quad-icon-box theme-${srv.colorTheme || 'amber'}`}>
                <Icon name={srv.icon} />
              </div>
              <h3 className="service-quad-title">{srv.title}</h3>
              <p className="service-quad-desc">{srv.desc}</p>
              <div className="service-quad-footer">
                <span className="service-quad-label">Inquire</span>
                <div className="service-quad-arrow-btn">
                  <Icon name="arrowUpRight" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
