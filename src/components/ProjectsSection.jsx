import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCard } from './ProjectCard';

export const ProjectsSection = memo(function ProjectsSection() {
  const { data, openCaseStudy } = usePortfolio();
  const projects = data.projects || [];
  const featured = projects.slice(0, 3);
  const designDriveUrl = data.personal?.designDriveUrl;

  return (
    <section id="projects" className="content-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Selected Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc">Selected branding, web, and AI work.</p>
        </div>

        <div className="projects-grid" id="projectsContainer">
          {featured.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenCaseStudy={openCaseStudy}
            />
          ))}
        </div>

        <div className="projects-expand-wrapper" style={{ gap: 12, flexWrap: 'wrap' }}>
          <Link to="/projects" className="btn-expand-projects" id="openProjectsPageBtn">
            <span className="expand-icon"><Icon name="spark" /></span>
            <span className="expand-text">View All {projects.length} Projects</span>
            <span className="expand-arrow">↗</span>
          </Link>
          {designDriveUrl && (
            <a
              href={designDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-drive-pill"
              style={{ padding: '12px 22px', fontSize: 13.5 }}
            >
              <span className="btn-icon"><Icon name="folder" /></span>
              <span>Design Files (Drive)</span>
              <span className="btn-icon"><Icon name="arrowUpRight" /></span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
});
