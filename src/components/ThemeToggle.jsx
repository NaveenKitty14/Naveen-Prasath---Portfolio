import React, { memo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const ThemeToggle = memo(function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = usePortfolio();
  const isBlue = theme === 'blue';
  const label = isBlue ? 'Dark Blue' : 'Midnight';
  const nextLabel = isBlue ? 'Midnight Rain' : 'Dark Blue';

  return (
    <button
      type="button"
      className={`theme-toggle-btn${compact ? ' is-compact' : ''}`}
      onClick={toggleTheme}
      aria-label={`Switch theme to ${nextLabel}`}
      aria-pressed={isBlue}
      title={`Theme: ${isBlue ? 'Dark Blue' : 'Midnight Rain'} — Click for ${nextLabel}`}
    >
      <span className={`theme-toggle-swatch swatch-${theme}`} aria-hidden="true" />
      {!compact && <span className="theme-toggle-label">{label}</span>}
    </button>
  );
});
