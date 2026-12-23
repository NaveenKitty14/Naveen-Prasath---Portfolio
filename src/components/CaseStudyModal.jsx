import React, { memo, useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectVisual } from './ProjectVisual';

export const CaseStudyModal = memo(function CaseStudyModal() {
  const {
    data,
    caseStudyId,
    openCaseStudy,
    closeCaseStudy,
    setContactDraftMessage
  } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();

  const projects = data.projects || [];
  const index = useMemo(
    () => (caseStudyId ? projects.findIndex((p) => p.id === caseStudyId) : -1),
    [caseStudyId, projects]
  );

  const project = index >= 0 ? projects[index] : null;
  const prevProject = project ? projects[(index - 1 + projects.length) % projects.length] : null;
  const nextProject = project ? projects[(index + 1) % projects.length] : null;

  const handleInquireSimilar = useCallback((e) => {
    if (!project) return;
    e.preventDefault();
    const msg = `Hi Naveen, I really liked your "${project.title}" case study and would love to collaborate on something similar.`;
    setContactDraftMessage(msg);
    closeCaseStudy();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'contact' } });
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('formName')?.focus(), 450);
    }
  }, [project, setContactDraftMessage, closeCaseStudy, location.pathname, navigate]);

  const isOpen = Boolean(project);

  return (
    <div
      id="projectCaseModal"
      className={`glass-modal-backdrop${isOpen ? ' is-open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCaseStudy();
      }}
    >
      <div
        className="glass-modal-dialog case-study-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="caseModalTitle"
      >
        <button
          type="button"
          className="glass-modal-close"
          id="closeCaseModalBtn"
          aria-label="Close case study"
          onClick={closeCaseStudy}
        >
          <Icon name="close" />
        </button>

        {project && (
          <div id="caseModalBody">
            <div className="case-modal-visual">
              <ProjectVisual project={project} />
            </div>
            <div className="case-modal-content">
              <div className="case-modal-badges">
                <span className="case-modal-index">
                  Project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                {project.period && <span className="case-modal-period">{project.period}</span>}
                <span className="case-modal-tag">{project.tag}</span>
              </div>
              <h2 className="case-modal-title" id="caseModalTitle">{project.title}</h2>
              <p className="case-modal-category">{project.category}</p>
              <p className="case-modal-desc">{project.description}</p>

              <div className="case-modal-section-label">Key Deliverables &amp; Highlights</div>
              <div className="project-capabilities-list" style={{ marginBottom: 18 }}>
                {(project.highlights || []).map((item, idx) => (
                  <div key={idx} className="capability-capsule">
                    <span className="capsule-check"><Icon name="check" /></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="case-modal-section-label">Tools &amp; Stack</div>
              <div className="project-tech-row" style={{ marginBottom: 22 }}>
                {(project.techStack || []).map((tech) => (
                  <span key={tech} className="modern-tech-badge">{tech}</span>
                ))}
              </div>

              <div className="case-modal-actions">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark-pill"
                  >
                    <span className="btn-icon"><Icon name="github" /></span>
                    <span>Open Repository</span>
                    <span className="btn-icon"><Icon name="arrowUpRight" /></span>
                  </a>
                )}
                {project.driveUrl && (
                  <a
                    href={project.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-drive-pill"
                  >
                    <span className="btn-icon"><Icon name="folder" /></span>
                    <span>Design Files (Drive)</span>
                    <span className="btn-icon"><Icon name="arrowUpRight" /></span>
                  </a>
                )}
                <a
                  href="#contact"
                  className="btn-glass-pill case-inquire-btn"
                  onClick={handleInquireSimilar}
                >
                  <span>Request Similar Project</span>
                  <span className="btn-icon"><Icon name="arrowUpRight" /></span>
                </a>
              </div>

              <div className="case-modal-nav">
                <button
                  type="button"
                  className="case-nav-btn"
                  onClick={() => prevProject && openCaseStudy(prevProject.id)}
                >
                  <span className="btn-icon"><Icon name="arrowLeft" /></span>
                  <span>{prevProject?.title}</span>
                </button>
                <button
                  type="button"
                  className="case-nav-btn"
                  onClick={() => nextProject && openCaseStudy(nextProject.id)}
                >
                  <span>{nextProject?.title}</span>
                  <span className="btn-icon"><Icon name="arrowRight" /></span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

export default CaseStudyModal;
