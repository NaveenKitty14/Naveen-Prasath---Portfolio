import React, { memo, useMemo, useState, useCallback, useEffect } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectVisual } from './ProjectVisual';

export const JourneySection = memo(function JourneySection() {
  const { data, openCaseStudy } = usePortfolio();

  const collections = useMemo(() => {
    const work = data.workExperience || [];
    const edu = data.education || [];
    const leadership = data.leadership || [];
    return {
      experience: work.map((job, idx) => ({
        id: job.id || `exp-${idx}`,
        category: 'experience',
        categoryLabel: 'Work Experience',
        icon: 'building',
        title: job.role,
        org: job.company,
        period: job.period,
        location: job.location || 'Coimbatore, India',
        subType: job.type || 'Role',
        isCurrent: Boolean(job.isCurrent),
        summary: job.summary || (job.highlights && job.highlights[0]) || '',
        highlights: job.highlights || [],
        tools: job.tools || [],
        relatedProjectIds: job.relatedProjectIds || [],
        projectShowcase: job.projectShowcase || []
      })),
      education: edu.map((ed, idx) => ({
        id: ed.id || `edu-${idx}`,
        category: 'education',
        categoryLabel: 'Academic Background',
        icon: 'graduationCap',
        title: ed.degree,
        org: ed.institution,
        period: ed.period,
        location: ed.location || 'Tamil Nadu, India',
        subType: ed.grade || 'Certification',
        isCurrent: false,
        summary: ed.details || '',
        highlights: ed.highlights?.length ? ed.highlights : (ed.details ? [ed.details] : []),
        tools: ed.tools || [],
        relatedProjectIds: ed.relatedProjectIds || [],
        projectShowcase: ed.projectShowcase || []
      })),
      'club-service': leadership.map((lead, idx) => ({
        id: lead.id || `club-${idx}`,
        category: 'club-service',
        categoryLabel: 'Club Service & Leadership',
        icon: 'award',
        title: lead.role,
        org: lead.organization,
        period: lead.period,
        location: lead.location || 'Coimbatore, India',
        subType: lead.type || 'Leadership & Governance',
        isCurrent: false,
        summary: lead.summary || (lead.highlights && lead.highlights[0]) || '',
        highlights: lead.highlights || [],
        tools: lead.tools || [],
        relatedProjectIds: lead.relatedProjectIds || [],
        projectShowcase: lead.projectShowcase || []
      }))
    };
  }, [data.workExperience, data.education, data.leadership]);

  const [activeCat, setActiveCat] = useState('experience');
  const [selectedByCat, setSelectedByCat] = useState(() => ({
    experience: (collections.experience.find((i) => i.id === 'krc-housing') || collections.experience[0])?.id || '',
    education: collections.education[0]?.id || '',
    'club-service': collections['club-service'][0]?.id || ''
  }));

  // Keep selected IDs valid if Admin studio edits/removes items
  useEffect(() => {
    setSelectedByCat((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const cat of ['experience', 'education', 'club-service']) {
        const list = collections[cat] || [];
        if (!list.some((i) => i.id === next[cat])) {
          next[cat] = list[0]?.id || '';
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [collections]);

  const currentList = collections[activeCat] || [];
  const selectedId = selectedByCat[activeCat];
  const selectedIndex = Math.max(0, currentList.findIndex((i) => i.id === selectedId));
  const selectedItem = currentList[selectedIndex] || currentList[0] || null;

  const projectsList = data.projects || [];
  const linkedProjects = useMemo(() => {
    if (!selectedItem) return [];
    return (selectedItem.relatedProjectIds || [])
      .map((id) => projectsList.find((p) => p.id === id))
      .filter(Boolean);
  }, [selectedItem, projectsList]);

  const selectRecord = useCallback((id) => {
    setSelectedByCat((prev) => ({ ...prev, [activeCat]: id }));
  }, [activeCat]);

  const handleStep = useCallback((dir) => {
    if (currentList.length <= 1) return;
    const nextIdx = (selectedIndex + dir + currentList.length) % currentList.length;
    selectRecord(currentList[nextIdx].id);
  }, [currentList, selectedIndex, selectRecord]);

  const handleListKeyDown = useCallback((e) => {
    if (!currentList.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    }
  }, [currentList.length, handleStep]);

  return (
    <section id="experience" className="content-section">
      <div className="container">
        <div className="section-header section-centered">
          <div className="section-eyebrow-text">CAREER &amp; BACKGROUND</div>
          <h2 className="section-title">My Journey</h2>
          <p className="section-desc">Key milestones across work, education, and club service.</p>

          <div className="journey-segmented-toggle" id="journeyTabBar" role="tablist" aria-label="Journey category tabs">
            {[
              { key: 'experience', label: 'Experience' },
              { key: 'education', label: 'Education' },
              { key: 'club-service', label: 'Club Service' }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`journey-seg-btn${activeCat === tab.key ? ' active' : ''}`}
                role="tab"
                aria-selected={activeCat === tab.key}
                onClick={() => setActiveCat(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="journey-master-detail-grid" id="journeyMasterDetail">
          <div className="journey-master-col">
            <div
              className="journey-timeline-track journey-master-list"
              id="journeyMasterList"
              role="listbox"
              aria-label="Select a journey milestone"
              onKeyDown={handleListKeyDown}
            >
              {currentList.map((item) => {
                const isSelected = selectedItem && item.id === selectedItem.id;
                return (
                  <div key={item.id} className={`journey-timeline-item${isSelected ? ' is-selected' : ''}`}>
                    <span
                      className={`journey-node-ring${item.isCurrent ? ' is-current' : ''}${isSelected ? ' is-selected' : ''}`}
                      aria-hidden="true"
                    >
                      <span className="journey-node-dot" />
                    </span>
                    <button
                      type="button"
                      className={`journey-master-card${isSelected ? ' is-selected' : ''}`}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => selectRecord(item.id)}
                    >
                      <div className="journey-card-top">
                        <span className={`journey-period-pill${item.isCurrent ? ' is-current' : ''}`}>
                          {item.period}
                        </span>
                        <span className="journey-master-arrow" aria-hidden="true">
                          <Icon name="arrowUpRight" />
                        </span>
                      </div>
                      <h3 className="journey-role-title">{item.title}</h3>
                      <div className="journey-org-row">
                        <span className="journey-org-ico"><Icon name={item.icon} /></span>
                        <span className="journey-org-name">{item.org}</span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="journey-detail-col">
            <div className="glass-card journey-detail-card" id="journeyDetailCard" aria-live="polite">
              {selectedItem && (
                <div key={selectedItem.id} className="journey-detail-inner is-animating">
                  <div className="journey-detail-top-badges">
                    <span className="journey-detail-cat-pill">{selectedItem.categoryLabel}</span>
                    <span className={`journey-period-pill${selectedItem.isCurrent ? ' is-current' : ''}`}>
                      {selectedItem.period}
                    </span>
                    {selectedItem.isCurrent && (
                      <span className="journey-live-pill">
                        <span className="journey-live-dot" />
                        Current Role
                      </span>
                    )}
                  </div>

                  <h3 className="journey-detail-title">{selectedItem.title}</h3>

                  <div className="journey-detail-org-bar">
                    <span className="journey-detail-org-chip">
                      <span className="journey-org-ico"><Icon name={selectedItem.icon} /></span>
                      <strong>{selectedItem.org}</strong>
                    </span>
                    <span className="journey-detail-sep" aria-hidden="true">·</span>
                    <span className="journey-detail-meta-txt">{selectedItem.subType}</span>
                    {selectedItem.location && (
                      <>
                        <span className="journey-detail-sep" aria-hidden="true">·</span>
                        <span className="journey-detail-loc">
                          <span className="journey-loc-ico"><Icon name="location" /></span>
                          <span>{selectedItem.location}</span>
                        </span>
                      </>
                    )}
                  </div>

                  {selectedItem.summary && (
                    <p className="journey-detail-summary">{selectedItem.summary}</p>
                  )}

                  {selectedItem.highlights.length > 0 && (
                    <div className="journey-detail-block">
                      <h4 className="journey-detail-heading">Highlights</h4>
                      <ul className="journey-detail-list">
                        {selectedItem.highlights.map((h, i) => (
                          <li key={i} className="journey-detail-li">
                            <span className="journey-li-ico" aria-hidden="true"><Icon name="check" /></span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedItem.tools.length > 0 && (
                    <div className="journey-detail-block">
                      <h4 className="journey-detail-heading">Skills</h4>
                      <div className="journey-tags-row journey-detail-tags">
                        {selectedItem.tools.map((t) => (
                          <span key={t} className="journey-tag-pill">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(linkedProjects.length > 0 || (selectedItem.projectShowcase || []).length > 0) && (
                    <div className="journey-detail-block">
                      <h4 className="journey-detail-heading">Related Work</h4>
                      <div className="journey-detail-projects">
                        {linkedProjects.map((proj) => (
                          <div
                            key={proj.id}
                            className="journey-project-card project-modal-trigger"
                            role="button"
                            tabIndex={0}
                            aria-label={`Open ${proj.title} case study`}
                            onClick={() => openCaseStudy(proj.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openCaseStudy(proj.id);
                              }
                            }}
                          >
                            <div className="journey-project-visual">
                              <ProjectVisual project={proj} />
                            </div>
                            <div className="journey-project-caption">
                              <div className="journey-project-meta">
                                <strong>{proj.title}</strong>
                                <span>{proj.tag}</span>
                              </div>
                              <span className="journey-project-open"><Icon name="arrowUpRight" /></span>
                            </div>
                          </div>
                        ))}

                        {(selectedItem.projectShowcase || []).map((shot, sIdx) => (
                          <div key={sIdx} className="journey-project-card journey-project-static">
                            <div className="journey-project-visual">
                              {shot.image ? (
                                <img src={shot.image} alt={shot.title} className="journey-showcase-img" loading="lazy" />
                              ) : (
                                <div className={`project-mockup-frame journey-mockup-${shot.accent === 'lime' ? 'lime' : 'blue'}`}>
                                  <div className="mockup-browser-bar">
                                    <span className="browser-dot dot-red" />
                                    <span className="browser-dot dot-yellow" />
                                    <span className="browser-dot dot-green" />
                                    <span className="mockup-url-pill">{shot.domain || 'showcase.local'}</span>
                                  </div>
                                  <div className="mockup-canvas-content generic-preview">
                                    <div className="journey-mock-badge">{shot.badge || 'HIGHLIGHT'}</div>
                                    <div className="generic-project-title-art">{shot.title}</div>
                                    <div className="journey-mock-sub">{shot.subtitle || ''}</div>
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="journey-project-caption">
                              <div className="journey-project-meta">
                                <strong>{shot.title}</strong>
                                <span>{shot.subtitle || ''}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="journey-detail-footer">
                    <span className="journey-record-counter">
                      Record {selectedIndex + 1} of {currentList.length}
                    </span>
                    <div className="journey-step-btns">
                      <button
                        type="button"
                        className="journey-step-btn"
                        disabled={currentList.length <= 1}
                        aria-label="Previous record"
                        onClick={() => handleStep(-1)}
                      >
                        <span className="btn-icon"><Icon name="arrowLeft" /></span>
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        className="journey-step-btn"
                        disabled={currentList.length <= 1}
                        aria-label="Next record"
                        onClick={() => handleStep(1)}
                      >
                        <span>Next</span>
                        <span className="btn-icon"><Icon name="arrowRight" /></span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {activeCat === 'education' && (
          <div className="glass-card linguistic-fluency-banner" id="journeyEducationBanner" style={{ marginTop: 28 }}>
            <div className="linguistic-banner-header">
              <div className="linguistic-header-left">
                <span className="linguistic-spark-icon"><Icon name="sparkleStar" /></span>
                <div>
                  <h4 className="linguistic-banner-title">Languages &amp; Communication</h4>
                  <span className="linguistic-banner-subtitle">Bilingual Professional &amp; Cultural Proficiency</span>
                </div>
              </div>
              <div className="linguistic-meta-badge">English &amp; Tamil</div>
            </div>
            <div className="linguistic-meters-grid">
              <div className="language-meter-row">
                <div className="lang-meta-row">
                  <div className="lang-label-group">
                    <span className="lang-display-name">English</span>
                    <span className="lang-proficiency-tag">Professional Working</span>
                  </div>
                  <span className="lang-percentage-score">90%</span>
                </div>
                <div className="lang-track-bar"><div className="lang-fill-bar fill-english" style={{ width: '90%' }} /></div>
              </div>
              <div className="language-meter-row">
                <div className="lang-meta-row">
                  <div className="lang-label-group">
                    <span className="lang-display-name">Tamil</span>
                    <span className="lang-proficiency-tag native-tag">Native</span>
                  </div>
                  <span className="lang-percentage-score">100%</span>
                </div>
                <div className="lang-track-bar"><div className="lang-fill-bar fill-tamil" style={{ width: '100%' }} /></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});
