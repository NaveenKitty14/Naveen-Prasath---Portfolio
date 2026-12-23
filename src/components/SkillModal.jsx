import React, { memo } from 'react';
import { Icon } from '../utils/icons';
import { usePortfolio } from '../context/PortfolioContext';

export const SkillModal = memo(function SkillModal() {
  const { data, skillModalState, closeSkillModal } = usePortfolio();
  const category = skillModalState ? (data.skills || [])[skillModalState.idx] : null;
  const isOpen = Boolean(category);

  return (
    <div
      id="skillDetailModal"
      className={`glass-modal-backdrop${isOpen ? ' is-open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSkillModal();
      }}
    >
      <div className="glass-modal-dialog skill-detail-dialog" role="dialog" aria-modal="true" aria-label="Skill category details">
        {category && (
          <>
            <div className="skill-modal-header">
              <div className="skill-card-top" style={{ marginBottom: 0 }}>
                <div className="skill-card-icon-badge">
                  <Icon name={skillModalState.iconKey || 'spark'} />
                </div>
                <div className="skill-card-heading-group">
                  <h3 className="skill-modal-title">{category.category}</h3>
                  <span className="skill-count-badge">{(category.items || []).length} Core Capabilities</span>
                </div>
              </div>
              <button
                type="button"
                className="glass-modal-close"
                id="closeSkillModalBtn"
                aria-label="Close skill details"
                onClick={closeSkillModal}
              >
                <Icon name="close" />
              </button>
            </div>
            <p className="skill-modal-desc">{category.description}</p>
            <div className="skill-chips-wrap skill-modal-chips">
              {(category.items || []).map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="skill-item-chip">
                  <span className="chip-icon-dot"><Icon name={item.icon} /></span>
                  <span className="chip-name">{item.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
});

export default SkillModal;
