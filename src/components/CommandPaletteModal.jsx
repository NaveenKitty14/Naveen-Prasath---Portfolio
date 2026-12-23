import React, { memo, useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const CommandPaletteModal = memo(function CommandPaletteModal() {
  const { data, theme, toggleTheme, cmdOpen, closeCmd, openCv, openCaseStudy, copyToClipboard } = usePortfolio();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (cmdOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [cmdOpen]);

  const items = useMemo(() => {
    const projects = data.projects || [];
    const jumpSection = (id) => {
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return [
      { group: 'Sections', label: 'Home & Overview', hint: '#home', run: () => jumpSection('home') },
      { group: 'Sections', label: 'About Me', hint: '#about', run: () => jumpSection('about') },
      { group: 'Sections', label: 'Tools & Skills Matrix', hint: '#skills', run: () => jumpSection('skills') },
      { group: 'Sections', label: 'My Journey', hint: '#experience', run: () => jumpSection('experience') },
      { group: 'Sections', label: 'Featured Projects', hint: '#projects', run: () => jumpSection('projects') },
      { group: 'Sections', label: 'Services I Offer', hint: '#services', run: () => jumpSection('services') },
      { group: 'Sections', label: 'Contact Console', hint: '#contact', run: () => jumpSection('contact') },
      { group: 'Actions', label: 'View & Print CV / Resume', hint: 'Modal', run: openCv },
      {
        group: 'Actions',
        label: `Switch Theme to ${theme === 'midnight' ? 'Dark Blue' : 'Midnight Rain'}`,
        hint: 'Theme',
        run: toggleTheme
      },
      { group: 'Actions', label: `Open All ${projects.length} Projects Archive`, hint: '/projects', run: () => navigate('/projects') },
      {
        group: 'Actions',
        label: 'Copy Email Address',
        hint: data.personal?.email || '',
        run: () => copyToClipboard(data.personal?.email || '', `Copied "${data.personal?.email}" to clipboard!`)
      },
      {
        group: 'Actions',
        label: 'Copy Primary Phone',
        hint: '+91 99945 44211',
        run: () => copyToClipboard('+919994544211', 'Copied "+919994544211" to clipboard!')
      },
      ...projects.map((proj) => ({
        group: 'Case Studies',
        label: proj.title,
        hint: proj.tag,
        run: () => openCaseStudy(proj.id)
      }))
    ];
  }, [data, theme, toggleTheme, location.pathname, navigate, openCv, openCaseStudy, copyToClipboard]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter(
      (item) =>
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div
      id="cmdPaletteModal"
      className={`glass-modal-backdrop${cmdOpen ? ' is-open' : ''}`}
      aria-hidden={!cmdOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCmd();
      }}
    >
      {cmdOpen && (
        <div className="glass-modal-dialog cmd-palette-dialog" role="dialog" aria-modal="true" aria-label="Quick Jump Palette">
          <div className="cmd-search-header">
            <span className="cmd-search-icon"><Icon name="search" /></span>
            <input
              ref={inputRef}
              type="text"
              id="cmdPaletteInput"
              className="cmd-search-input"
              placeholder="Search sections, project case studies, or actions..."
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="cmd-esc-badge" id="closeCmdBtn" onClick={closeCmd}>
              ESC
            </button>
          </div>

          <div className="cmd-results-list" id="cmdResultsList">
            {!filtered.length ? (
              <div className="cmd-empty">No matching commands or projects.</div>
            ) : (
              filtered.map((item, idx) => (
                <button
                  key={`${item.group}-${item.label}-${idx}`}
                  type="button"
                  className="cmd-result-item"
                  onClick={() => {
                    closeCmd();
                    item.run();
                  }}
                >
                  <span className="cmd-item-group">{item.group}</span>
                  <span className="cmd-item-label">{item.label}</span>
                  <span className="cmd-item-hint">{item.hint}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default CommandPaletteModal;
