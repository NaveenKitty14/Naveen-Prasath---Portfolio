import React, { memo, useCallback } from 'react';
import { Icon } from '../utils/icons';
import { ProjectVisual } from './ProjectVisual';

export const ProjectCard = memo(function ProjectCard({ project, index, onOpenCaseStudy }) {
  const handleOpen = useCallback(() => {
    if (onOpenCaseStudy) onOpenCaseStudy(project.id);
  }, [onOpenCaseStudy, project.id]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  }, [handleOpen]);

  const stack = project.techStack || [];

  return (
    <div className="glass-card modern-project-card" data-project-id={project.id}>
      <div
        className="card-visual-wrapper project-modal-trigger"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`View case study for ${project.title}`}
      >
        <ProjectVisual project={project} eager={index < 6} />
        <span className="project-floating-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-floating-category">{project.tag}</span>
      </div>

      <div className="project-body-content">
        <h3 className="project-modern-title">{project.title}</h3>
        <p className="project-modern-desc">{project.description}</p>

        <div className="project-tech-row">
          {stack.slice(0, 4).map((tech) => (
            <span key={tech} className="modern-tech-badge">{tech}</span>
          ))}
          {stack.length > 4 && (
            <span className="modern-tech-badge">+{stack.length - 4}</span>
          )}
        </div>

        <div className="project-modern-footer project-footer-split">
          <button
            type="button"
            className="btn-case-study-pill project-modal-trigger"
            onClick={handleOpen}
          >
            <span className="btn-icon"><Icon name="layers" /></span>
            <span>Case Study</span>
          </button>
          <div className="project-footer-links">
            {project.driveUrl && (
              <a
                href={project.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-drive-pill btn-drive-compact"
                title="Open design files on Google Drive"
              >
                <span className="btn-icon"><Icon name="folder" /></span>
                <span>Drive</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-project-cta"
              >
                <span className="btn-icon"><Icon name="github" /></span>
                <span>Repository</span>
                <span className="btn-icon"><Icon name="arrowUpRight" /></span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
