import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { ProjectCard } from '../components/ProjectCard';

export default function ProjectsArchivePage() {
  const { data, openCaseStudy } = usePortfolio();
  const [searchParams] = useSearchParams();
  const p = data.personal || {};
  const projects = data.projects || [];

  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    document.title = 'Projects — Naveen Prasath | Creative Designer & Developer';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const projParam = searchParams.get('project');
    if (projParam) openCaseStudy(projParam);
  }, [searchParams, openCaseStudy]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement !== searchRef.current &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const typeCounts = useMemo(() => {
    return projects.reduce((acc, pr) => {
      acc[pr.type] = (acc[pr.type] || 0) + 1;
      return acc;
    }, {});
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesCat = filter === 'all' || project.type === filter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tag.toLowerCase().includes(q) ||
        (project.techStack || []).some((t) => t.toLowerCase().includes(q)) ||
        (project.highlights || []).some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [projects, filter, query]);

  const handleReset = () => {
    setFilter('all');
    setQuery('');
    searchRef.current?.focus();
  };

  return (
    <div className="projects-page-body">
      <ScrollProgressBar />
      <div className="bg-ambient" aria-hidden="true">
        <div className="ambient-glow-mesh mesh-1" />
        <div className="ambient-glow-mesh mesh-2" />
        <div className="ambient-glow-mesh mesh-3" />
      </div>

      <div className="app-root projects-archive-root">
        <header className="archive-top-navbar">
          <div className="container archive-nav-container">
            <Link to="/" className="btn-back-home">
              <span className="btn-icon"><Icon name="arrowLeft" /></span>
              <span>Back to Portfolio</span>
            </Link>

            <div className="archive-nav-brand">
              <span className="nav-initials">{p.initials || 'NP'}</span>
              <span className="nav-brand-name">{p.name}</span>
            </div>

            <div className="archive-nav-actions">
              <Link to="/" state={{ scrollTo: 'contact' }} className="btn-glass-pill" style={{ padding: '8px 16px', fontSize: 13 }}>
                Hire Me ↗
              </Link>
            </div>
          </div>
        </header>

        <section className="archive-hero-section">
          <div className="container">
            <div className="archive-hero-box">
              <div className="matrix-eyebrow-badge">
                <span className="matrix-sparkle"><Icon name="spark" /></span>
                <span>PORTFOLIO ARCHIVE · {projects.length} PROJECTS</span>
              </div>
              <h1 className="archive-page-title">All Projects</h1>
              <p className="archive-page-subtitle">
                Selected web, branding, mobile, and AI work. Click any project for its full case study.
              </p>

              <div className="archive-search-toolbar">
                <div className="archive-search-box">
                  <span className="archive-search-icon"><Icon name="search" /></span>
                  <input
                    ref={searchRef}
                    type="text"
                    id="projectSearchInput"
                    className="archive-search-input"
                    placeholder="Search projects or tech stack (React, PyTorch, Figma)..."
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {query && (
                    <button
                      type="button"
                      id="clearSearchBtn"
                      className="clear-search-btn"
                      title="Clear search"
                      onClick={() => {
                        setQuery('');
                        searchRef.current?.focus();
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="project-filters archive-filters" id="archiveFilterBar">
                  {[
                    { id: 'all', label: `All Projects (${projects.length})` },
                    { id: 'web', label: `Web & Full-Stack (${typeCounts.web || 0})` },
                    { id: 'design', label: `UI/UX & Branding (${typeCounts.design || 0})` },
                    { id: 'ai', label: `AI & Machine Learning (${typeCounts.ai || 0})` },
                    { id: 'mobile', label: `Mobile Apps (${typeCounts.mobile || 0})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`filter-btn${filter === tab.id ? ' active' : ''}`}
                      onClick={() => setFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="archive-counter-bar" style={{ gap: 14, flexWrap: 'wrap' }}>
                <span>
                  Showing <strong id="matchCount">{filtered.length}</strong> of {projects.length} projects
                </span>
                {p.designDriveUrl && (
                  <a
                    href={p.designDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-drive-pill btn-drive-compact"
                  >
                    <span className="btn-icon"><Icon name="folder" /></span>
                    <span>All Design Files (Drive) ↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="archive-grid-section">
          <div className="container">
            <div className="projects-grid" id="archiveProjectsContainer">
              {!filtered.length ? (
                <div className="projects-empty-state">
                  <div className="empty-icon">🔍</div>
                  <h3 className="empty-title">No matching projects found</h3>
                  <p className="empty-desc">
                    We couldn&apos;t find any projects matching your search term. Try another keyword or reset the category filter.
                  </p>
                  <button id="resetSearchBtn" className="btn-dark-pill" style={{ marginTop: 14 }} onClick={handleReset}>
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filtered.map((proj, idx) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    index={idx}
                    onOpenCaseStudy={openCaseStudy}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        <section className="archive-cta-section">
          <div className="container">
            <div className="glass-card archive-collab-card">
              <div className="collab-content">
                <div className="collab-badge">COLLABORATION &amp; INQUIRIES</div>
                <h3 className="collab-title">Have a project or design challenge in mind?</h3>
                <p className="collab-desc">Available for freelance branding, frontend, and creative direction.</p>
              </div>
              <div className="collab-action">
                <Link to="/" state={{ scrollTo: 'contact' }} className="btn-dark-pill" style={{ padding: '14px 28px', fontSize: 14 }}>
                  <span>Start a Conversation</span>
                  <span className="btn-icon"><Icon name="arrowUpRight" /></span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div className="footer-copy">© {new Date().getFullYear()} {p.name}. All rights reserved.</div>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/" state={{ scrollTo: 'skills' }}>Skills</Link>
              <Link to="/" state={{ scrollTo: 'experience' }}>Journey</Link>
              <Link to="/" state={{ scrollTo: 'contact' }}>Contact</Link>
              <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={p.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
