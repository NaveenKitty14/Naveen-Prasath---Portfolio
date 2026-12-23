import React, { memo, useState, useMemo, useCallback } from 'react';
import { Icon, TechIcon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

const TOOL_ALIASES = {
  adobephotoshop: ['photoshop'],
  adobeillustrator: ['illustrator'],
  adobeaftereffects: ['after effects'],
  adobeindesign: ['indesign'],
  adobexd: ['adobe xd', 'xd'],
  davinciresolve: ['davinci', 'davinci resolve'],
  'react.js': ['react'],
  reactjs: ['react'],
  github: ['git', 'github'],
  git: ['git']
};

function getHexPerimeterCoords(cxPct, cyPct, rxPct, ryPct, t) {
  const angles = [-90, -30, 30, 90, 150, 210].map((a) => (a * Math.PI) / 180);
  const wrapped = ((t % 1) + 1) % 1;
  const edgeFloat = wrapped * 6;
  const idx = Math.floor(edgeFloat);
  const localT = edgeFloat - idx;
  const a1 = angles[idx];
  const a2 = angles[(idx + 1) % 6];
  const x1 = cxPct + rxPct * Math.cos(a1);
  const y1 = cyPct + ryPct * Math.sin(a1);
  const x2 = cxPct + rxPct * Math.cos(a2);
  const y2 = cyPct + ryPct * Math.sin(a2);
  return {
    x: `${(x1 + (x2 - x1) * localT).toFixed(2)}%`,
    y: `${(y1 + (y2 - y1) * localT).toFixed(2)}%`
  };
}

function getCategoryMeta(categoryName) {
  if (categoryName.includes('UI/UX')) return { theme: 'design', filterCat: 'design', catIcon: 'layout' };
  if (categoryName.includes('Video')) return { theme: 'video', filterCat: 'video', catIcon: 'video' };
  if (categoryName.includes('Web')) return { theme: 'dev', filterCat: 'dev', catIcon: 'code' };
  if (categoryName.includes('AI')) return { theme: 'ai', filterCat: 'ai', catIcon: 'cpu' };
  if (categoryName.includes('Soft')) return { theme: 'soft', filterCat: 'soft', catIcon: 'award' };
  return { theme: 'brand', filterCat: 'brand', catIcon: 'pen' };
}

export const SkillsSection = memo(function SkillsSection() {
  const { data, openCaseStudy, openSkillModal } = usePortfolio();
  const p = data.personal || {};
  const constellation = data.constellation || {};
  const skills = data.skills || [];
  const projects = data.projects || [];

  const [constFilter, setConstFilter] = useState('all');
  const [selectedTool, setSelectedTool] = useState(null);
  const [skillFilter, setSkillFilter] = useState('all');

  const allNodes = useMemo(() => {
    const inner = (constellation.innerRing || []).map((n, i, arr) => ({
      ...n,
      ring: 'inner',
      pos: getHexPerimeterCoords(50, 50, 25.5, 27.6, i / arr.length)
    }));
    const outer = (constellation.outerRing || []).map((n, i, arr) => ({
      ...n,
      ring: 'outer',
      pos: getHexPerimeterCoords(50, 50, 42.2, 44.5, (i + 0.5) / arr.length)
    }));
    return [...inner, ...outer];
  }, [constellation.innerRing, constellation.outerRing]);

  const matchingProjects = useMemo(() => {
    if (!selectedTool) return [];
    const key = selectedTool.name.toLowerCase().replace(/\s+/g, '');
    const terms = TOOL_ALIASES[key] || [selectedTool.name.toLowerCase()];
    return projects.filter((proj) =>
      (proj.techStack || []).some((t) => terms.some((term) => t.toLowerCase().includes(term)))
    );
  }, [selectedTool, projects]);

  const totalSkillsCount = useMemo(
    () => skills.reduce((sum, c) => sum + (c.items || []).length, 0),
    [skills]
  );

  const visibleSkillCards = useMemo(() => {
    return skills
      .map((category, idx) => ({ category, idx, ...getCategoryMeta(category.category || '') }))
      .filter((item) => skillFilter === 'all' || item.filterCat === skillFilter);
  }, [skills, skillFilter]);

  const handleInspectTool = useCallback((node) => {
    setSelectedTool(node);
  }, []);

  return (
    <section id="skills" className="content-section">
      <div className="container">
        <div className="section-header section-centered">
          <div className="section-eyebrow-text">TOOLS &amp; SKILLS</div>
          <h2 className="section-title">Technologies &amp; Creative Ecosystem</h2>
          <p className="section-desc">
            An integrated constellation of industry-standard creative tools, full-stack frameworks, and modern technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="constellation-card-frame" id="constellationCard">
          <div className="constellation-orbit-bg" />

          <div className="constellation-filter-bar" id="constellationFilterBar">
            {[
              { id: 'all', label: `All Ecosystem (${allNodes.length})` },
              { id: 'design', label: 'UI/UX & Design' },
              { id: 'video', label: 'Video & 3D Motion' },
              { id: 'dev', label: 'Web, Mobile & Backend' },
              { id: 'ai', label: 'AI, ML & LLMs' }
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`const-filter-btn${constFilter === btn.id ? ' active' : ''}`}
                onClick={() => setConstFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="honeycomb-stage">
            <svg className="honeycomb-orbit-svg" viewBox="0 0 600 540" fill="none" aria-hidden="true">
              <polygon
                points="300,29.7 519.3,149.9 519.3,390.2 300,510.3 80.7,390.2 80.7,149.9"
                stroke="rgba(199, 245, 46, 0.28)"
                strokeWidth="1.35"
              />
              <polygon
                points="300,121.0 432.5,195.5 432.5,344.5 300,419.0 167.5,344.5 167.5,195.5"
                stroke="rgba(59, 130, 246, 0.42)"
                strokeWidth="1.35"
              />
              <line x1="300" y1="29.7" x2="300" y2="121.0" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="519.3" y1="149.9" x2="432.5" y2="195.5" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="519.3" y1="390.2" x2="432.5" y2="344.5" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="300" y1="510.3" x2="300" y2="419.0" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="80.7" y1="390.2" x2="167.5" y2="344.5" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="80.7" y1="149.9" x2="167.5" y2="195.5" stroke="rgba(199, 245, 46, 0.16)" strokeWidth="1" strokeDasharray="4 4" />
            </svg>

            <div className="constellation-center-hub hex-center-wrap" title={`${p.name} • Creative Ecosystem`}>
              <div className="hex-center-shape">
                {constellation.center?.logoImage ? (
                  <img src={constellation.center.logoImage} alt={`${p.name} logo`} className="hex-center-logo" />
                ) : (
                  <div className="hex-center-fallback" aria-hidden="true">
                    <span className="hex-center-monogram">{p.initials || 'NP'}</span>
                    <span className="hex-center-sub">CORE</span>
                  </div>
                )}
              </div>
              <div className="node-tooltip">
                {p.name} <span className="node-tooltip-role">• {constellation.center?.role || 'Creative Core'}</span>
              </div>
            </div>

            {allNodes.map((node) => {
              const isMatch = constFilter === 'all' || node.category === constFilter;
              const isSelected = selectedTool?.name === node.name;
              const cls = [
                'constellation-node hex-node-wrap',
                `hex-size-${node.size || 'md'}`,
                constFilter !== 'all' && isMatch ? 'highlighted' : '',
                constFilter !== 'all' && !isMatch ? 'dimmed' : '',
                isSelected ? 'is-selected' : ''
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <div
                  key={`${node.ring}-${node.name}`}
                  className={cls}
                  style={{ '--hex-x': node.pos.x, '--hex-y': node.pos.y }}
                  role="button"
                  tabIndex={0}
                  title={`${node.name} • ${node.role}`}
                  onClick={() => handleInspectTool(node)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleInspectTool(node);
                    }
                  }}
                >
                  <div className="hex-node-shape">
                    <div className="constellation-node-icon">
                      <TechIcon name={node.iconKey} />
                    </div>
                  </div>
                  <div className="node-tooltip">
                    {node.name} <span className="node-tooltip-role">• {node.role}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="constellation-inspector" id="constellationInspector">
            {!selectedTool ? (
              <span className="inspector-hint">Click any tool node above to inspect its role &amp; linked projects.</span>
            ) : (
              <div className="inspector-active">
                <div className="inspector-meta">
                  <strong>{selectedTool.name}</strong>
                  <span>{selectedTool.role}</span>
                </div>
                <div className="inspector-projects">
                  {matchingProjects.length ? (
                    matchingProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        className="inspector-project-pill"
                        onClick={() => openCaseStudy(proj.id)}
                      >
                        <span>{proj.title}</span>
                        <span>↗</span>
                      </button>
                    ))
                  ) : (
                    <span className="inspector-none">Core creative &amp; workflow stack</span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="constellation-disciplines-row">
            <div className="discipline-capsule-item">
              <span className="disc-dot theme-design" />
              <span className="disc-label">UI/UX &amp; Graphic Design</span>
            </div>
            <div className="discipline-capsule-item">
              <span className="disc-dot theme-dev" />
              <span className="disc-label">Frontend &amp; Development</span>
            </div>
            <div className="discipline-capsule-item">
              <span className="disc-dot theme-video" />
              <span className="disc-label">Video &amp; Motion Graphics</span>
            </div>
            <div className="discipline-capsule-item">
              <span className="disc-dot theme-ai" />
              <span className="disc-label">AI &amp; Smart Systems</span>
            </div>
          </div>
        </div>

        <div className="skills-matrix-header">
          <div className="matrix-eyebrow-badge">
            <span className="matrix-sparkle"><Icon name="spark" /></span>
            <span>CORE COMPETENCIES &amp; SKILLS DIRECTORY</span>
          </div>
          <h3 className="skills-matrix-title">All Technical &amp; Creative Skills</h3>
          <p className="skills-matrix-subtitle">
            Complete multi-disciplinary capabilities across visual design, creative coding, post-production, applied AI, and team leadership.
          </p>

          <div className="skills-matrix-filter-bar" id="skillsMatrixFilterBar">
            {[
              { id: 'all', label: `All Disciplines (${totalSkillsCount})` },
              { id: 'brand', label: `Brand & Print (${(skills[0]?.items || []).length})` },
              { id: 'design', label: `UI/UX Systems (${(skills[1]?.items || []).length})` },
              { id: 'video', label: `Video & 3D (${(skills[2]?.items || []).length})` },
              { id: 'dev', label: `Full-Stack Dev (${(skills[3]?.items || []).length})` },
              { id: 'ai', label: `AI & Security (${(skills[4]?.items || []).length})` },
              { id: 'soft', label: `Soft Skills (${(skills[5]?.items || []).length})` }
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`matrix-filter-btn${skillFilter === btn.id ? ' active' : ''}`}
                onClick={() => setSkillFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-matrix-grid" id="skillsMatrixGrid">
          {visibleSkillCards.map(({ category, idx, theme, catIcon }) => (
            <div
              key={category.category}
              className={`glass-card skill-matrix-card skill-card-interactive theme-${theme}${skillFilter !== 'all' ? ' highlighted' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`View ${category.category} details`}
              onClick={() => openSkillModal(idx, catIcon)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openSkillModal(idx, catIcon);
                }
              }}
            >
              <div className="skill-card-top">
                <div className="skill-card-icon-badge"><Icon name={catIcon} /></div>
                <div className="skill-card-heading-group">
                  <h4 className="skill-card-title">{category.category}</h4>
                  <span className="skill-count-badge">{(category.items || []).length} Skills</span>
                </div>
              </div>
              <p className="skill-card-desc">{category.description}</p>
              <div className="skill-card-footer">
                <span className="skill-card-cta-label">View {(category.items || []).length} Skills</span>
                <div className="skill-card-arrow-btn">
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
