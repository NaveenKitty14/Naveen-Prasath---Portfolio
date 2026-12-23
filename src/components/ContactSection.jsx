import React, { memo, useState, useEffect, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

function formatIstNow() {
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
    return `${formatted} IST`;
  } catch (_) {
    return 'IST';
  }
}

export const ContactSection = memo(function ContactSection() {
  const { data, contactDraftMessage, setContactDraftMessage, showToast, copyToClipboard } = usePortfolio();
  const p = data.personal || {};
  const contact = data.contact || {};

  const [istTime, setIstTime] = useState(() => formatIstNow());
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [sending, setSending] = useState(false);
  const [submittedData, setSubmittedData] = useState(null); // { name, email, message, subject, bodyText, deliveredDirect }

  useEffect(() => {
    const timer = setInterval(() => setIstTime(formatIstNow()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (contactDraftMessage) {
      setMessage(contactDraftMessage);
      setErrors((prev) => ({ ...prev, message: false }));
      setSubmittedData(null);
      setContactDraftMessage('');
    }
  }, [contactDraftMessage, setContactDraftMessage]);

  const validate = useCallback(() => {
    const nErr = !name.trim();
    const eErr = !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const mErr = !message.trim();
    setErrors({ name: nErr, email: eErr, message: mErr });
    return !nErr && !eErr && !mErr;
  }, [name, email, message]);

  const buildPayload = useCallback(() => {
    const cleanName = name.trim() || 'Prospective Client';
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    const subject = `[Portfolio Inquiry] Message from ${cleanName}`;
    const bodyText = `Hi Naveen,\n\nName: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMsg}\n\n— Sent from portfolio contact form (${p.email})`;
    return { name: cleanName, email: cleanEmail, message: cleanMsg, subject, bodyText };
  }, [name, email, message, p.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || sending) return;
    const payload = buildPayload();
    const provider = (contact.formProvider || 'mailto').toLowerCase();
    const w3Key = (contact.web3formsKey || '').trim();
    const fsUrl = (contact.formspreeUrl || '').trim();
    let deliveredDirect = false;

    if (provider === 'web3forms' && w3Key) {
      setSending(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: w3Key,
            subject: payload.subject,
            from_name: 'Portfolio Contact Form',
            name: payload.name,
            email: payload.email,
            message: payload.message
          })
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.success) deliveredDirect = true;
      } catch (_) {
        // Graceful fallback
      }
      setSending(false);
    } else if (provider === 'formspree' && fsUrl) {
      setSending(true);
      try {
        const res = await fetch(fsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _replyto: payload.email,
            _subject: payload.subject,
            message: payload.message
          })
        });
        if (res.ok) deliveredDirect = true;
      } catch (_) {
        // Graceful fallback
      }
      setSending(false);
    }

    if (deliveredDirect) {
      showToast('Message delivered directly to inbox!');
    } else {
      copyToClipboard(payload.bodyText, 'Copied message to clipboard!');
      window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.bodyText)}`;
    }

    setSubmittedData({ ...payload, deliveredDirect });
  };

  const handleOpenGmail = () => {
    const payload = submittedData || (validate() ? buildPayload() : null);
    if (!payload) return;
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.email)}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.bodyText)}`,
      '_blank',
      'noopener,noreferrer'
    );
    showToast('Opening in Gmail Web...');
  };

  const handleOpenWhatsApp = () => {
    if (!validate()) return;
    const payload = buildPayload();
    const waMsg = `Hi Naveen, I'm ${payload.name} (${payload.email}).\n\n${payload.message}`;
    window.open(
      `https://wa.me/919994544211?text=${encodeURIComponent(waMsg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    showToast('Opening WhatsApp chat...');
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({ name: false, email: false, message: false });
    setSubmittedData(null);
  };

  return (
    <section id="contact" className="content-section">
      <div className="container">
        <div className="section-header reveal-init">
          <div className="section-badge">Get In Touch</div>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-desc">{contact.subheading}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-column reveal-init">
            <div className="availability-status-card">
              <div className="status-indicator-wrap">
                <span className="status-dot-pulse" />
                <span className="status-dot" />
              </div>
              <div className="status-text-wrap">
                <div className="status-title">AVAILABLE FOR PROJECTS</div>
                <div className="status-subtitle">
                  {p.location} · <span id="liveIstTime">{istTime}</span>
                </div>
              </div>
            </div>

            <div className="contact-channels-list">
              <div className="glass-card contact-channel-card theme-channel-email">
                <div className="channel-icon theme-email"><Icon name="email" /></div>
                <div className="channel-meta">
                  <span className="channel-category-label">Email</span>
                  <h4 className="channel-value">{p.email}</h4>
                </div>
                <div className="channel-actions-group">
                  <button
                    type="button"
                    className="channel-action-btn copy-btn"
                    aria-label="Copy Email"
                    onClick={() => copyToClipboard(p.email, `Copied "${p.email}" to clipboard!`)}
                  >
                    <span className="action-icon"><Icon name="copy" /></span>
                    <span className="action-text">Copy</span>
                  </button>
                  <a href={`mailto:${p.email}`} className="channel-action-btn direct-link" aria-label="Send email">
                    <span className="action-icon"><Icon name="arrowUpRight" /></span>
                  </a>
                </div>
              </div>

              <div className="glass-card contact-channel-card theme-channel-phone">
                <div className="channel-icon theme-phone"><Icon name="phone" /></div>
                <div className="channel-meta">
                  <span className="channel-category-label">Phone / WhatsApp</span>
                  <h4 className="channel-value">{(p.phones && p.phones[0]) || '+91 99945 44211'}</h4>
                </div>
                <div className="channel-actions-group">
                  <button
                    type="button"
                    className="channel-action-btn copy-btn"
                    aria-label="Copy Phone Number"
                    onClick={() => copyToClipboard('+919994544211', 'Copied "+919994544211" to clipboard!')}
                  >
                    <span className="action-icon"><Icon name="copy" /></span>
                    <span className="action-text">Copy</span>
                  </button>
                  <a
                    href="https://wa.me/919994544211?text=Hi%20Naveen,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-action-btn direct-link whatsapp-btn"
                    aria-label="Chat on WhatsApp"
                  >
                    <span className="action-icon"><Icon name="whatsapp" /></span>
                    <span className="action-text">Chat</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card contact-social-pill">
                <span className="channel-icon-sm"><Icon name="linkedin" /></span>
                <span className="social-pill-name">LinkedIn</span>
                <span className="social-pill-arrow"><Icon name="arrowUpRight" /></span>
              </a>
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="glass-card contact-social-pill">
                <span className="channel-icon-sm"><Icon name="github" /></span>
                <span className="social-pill-name">GitHub</span>
                <span className="social-pill-arrow"><Icon name="arrowUpRight" /></span>
              </a>
            </div>
          </div>

          <div className="glass-card contact-form-card reveal-init" id="contactFormContainer">
            <div className="inquiry-header-row">
              <h3 className="inquiry-card-title">Send a Message</h3>
            </div>

            {!submittedData ? (
              <form id="contactForm" onSubmit={handleSubmit} noValidate>
                <div className="form-row-twin">
                  <div className="form-group">
                    <label className="form-label" htmlFor="formName">Name</label>
                    <input
                      type="text"
                      id="formName"
                      className={`form-input${errors.name ? ' is-invalid' : ''}`}
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (e.target.value.trim()) setErrors((prev) => ({ ...prev, name: false }));
                      }}
                      required
                    />
                    {errors.name && <span className="field-error-hint" id="nameError" style={{ display: 'block' }}>Please enter your name</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="formEmail">Email</label>
                    <input
                      type="email"
                      id="formEmail"
                      className={`form-input${errors.email ? ' is-invalid' : ''}`}
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value.trim())) {
                          setErrors((prev) => ({ ...prev, email: false }));
                        }
                      }}
                      required
                    />
                    {errors.email && <span className="field-error-hint" id="emailError" style={{ display: 'block' }}>Please enter a valid email address</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="formMessage">Message</label>
                  <textarea
                    id="formMessage"
                    className={`form-textarea${errors.message ? ' is-invalid' : ''}`}
                    placeholder="Tell me briefly about your project..."
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (e.target.value.trim()) setErrors((prev) => ({ ...prev, message: false }));
                    }}
                    required
                  />
                  {errors.message && <span className="field-error-hint" id="messageError" style={{ display: 'block' }}>Please enter your message</span>}
                </div>
                <div className="form-submit-actions">
                  <button type="submit" className="submit-main-btn" id="submitContactBtn" disabled={sending}>
                    <span className="btn-label">{sending ? 'Sending...' : 'Send Message'}</span>
                    <span className="btn-icon"><Icon name="arrowUpRight" /></span>
                  </button>
                  <div className="form-direct-options">
                    <button type="button" className="alt-action-pill" id="openGmailWebBtn" onClick={handleOpenGmail}>
                      <span>Gmail</span>
                      <span className="pill-ext-arrow">↗</span>
                    </button>
                    <button type="button" className="alt-action-pill" id="sendViaWhatsAppBtn" onClick={handleOpenWhatsApp}>
                      <span>WhatsApp</span>
                      <span className="pill-ext-arrow">↗</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div id="formSuccessState" className="form-success-celebration">
                <div className="success-icon-badge"><Icon name="checkCircle" /></div>
                <h3 className="success-headline">Message Sent!</h3>
                <p className="success-desc" id="successDesc">
                  {submittedData.deliveredDirect ? (
                    <>Thank you, <strong>{submittedData.name}</strong>! Your message was delivered directly to Naveen&apos;s inbox.</>
                  ) : (
                    <>Thank you, <strong>{submittedData.name}</strong>! Your message has been prepared in your email client and copied to your clipboard.</>
                  )}
                </p>
                <div className="success-details-summary" id="successSummaryBox">
                  <div style={{ marginBottom: 6 }}><strong>Recipient:</strong> {p.email}</div>
                  <div style={{ marginBottom: 6 }}><strong>From:</strong> {submittedData.name} ({submittedData.email})</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 10, borderTop: '1px dashed rgba(9,62,120,0.45)', paddingTop: 10 }}>
                    <strong>Message:</strong><br />
                    <span style={{ whiteSpace: 'pre-wrap' }}>{submittedData.message}</span>
                  </div>
                </div>
                <div className="success-actions-row">
                  <button type="button" className="btn-primary-pill" id="openGmailWebSuccessBtn" onClick={handleOpenGmail}>
                    <span>Open in Gmail Web</span>
                    <span>↗</span>
                  </button>
                  <button type="button" className="btn-secondary-pill" id="resetContactFormBtn" onClick={handleReset}>
                    <span>Send Another Message</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
