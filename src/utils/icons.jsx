import React, { memo } from 'react';

const ICON_ELEMENTS = {
  home: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3.2 3.5 10.1a1 1 0 0 0-.37.78V20a1 1 0 0 0 1 1h5.37v-5.5a2.5 2.5 0 0 1 5 0V21h5.37a1 1 0 0 0 1-1v-9.12a1 1 0 0 0-.37-.78L12 3.2z" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21h18M5 21V7l7-4v18M12 10h7v11M8.5 10.5h.01M8.5 14h.01M8.5 17.5h.01M15.5 14h.01M15.5 17.5h.01" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  ),
  folder: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  ),
  arrowUpRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  ),
  arrowLeft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  downloadArrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  ),
  sparkleStar: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  arrowUp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m18 15-6-6-6 6" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  graduationCap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  printer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7c0-.9-.8-1.7-1.8-1.7z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.78 14.07c-.24.68-1.4 1.28-1.92 1.34-.51.06-1.15.09-3.72-.94-3.19-1.28-5.24-4.54-5.4-4.75-.16-.21-1.3-1.73-1.3-3.3 0-1.57.82-2.34 1.11-2.66.29-.32.64-.4.86-.4.22 0 .43.01.62.01.2 0 .47-.08.73.55.27.64.91 2.22.99 2.38.08.16.14.35.03.56-.11.21-.17.34-.34.54-.17.2-.36.45-.51.6-.17.17-.35.36-.15.7.2.34.89 1.47 1.91 2.38 1.31 1.17 2.42 1.53 2.76 1.7.34.17.54.14.74-.08.2-.23.86-.99 1.09-1.33.23-.34.46-.29.77-.17.32.11 2.01.95 2.36 1.12.35.17.58.26.66.4.08.15.08.85-.16 1.53z" />
    </svg>
  ),
  checkCircle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  lay: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m10 9 5 3-5 3z" />
    </svg>
  ),
  cpu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
    </svg>
  ),
  mob: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </svg>
  ),
  srv: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="7" rx="2" />
      <rect x="3" y="14" width="18" height="7" rx="2" />
      <path d="M7 6.5h.01M7 17.5h.01" />
    </svg>
  ),
  flame: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" />
    </svg>
  ),
  db: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  ),
  cube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12 3 7" />
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.2 2 4.5 13.5h6.6L9.8 22l9.7-11.8h-6.7L13.2 2z" />
    </svg>
  ),
  pen: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 19 7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  pal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </svg>
  ),
  mega: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1zM18 9a4 4 0 0 1 0 6" />
    </svg>
  ),
  img: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  type: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 6V4h14v2M12 4v16M9 20h6" />
    </svg>
  ),
  vid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m10 9 5 3-5 3z" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="8" r="2" />
      <path d="M6 7v10M18 10c0 4-6 3-12 7" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
};

export const Icon = memo(function Icon({ name }) {
  return ICON_ELEMENTS[name] || ICON_ELEMENTS.spark;
});

const TECH_ICON_ELEMENTS = {
  figma: (
    <svg viewBox="0 0 38 57" fill="none" width="24" height="24" aria-hidden="true">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  ),
  adobexd: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#470137" />
      <text x="5" y="19" fill="#FF61F6" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">Xd</text>
    </svg>
  ),
  photoshop: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#001E36" />
      <text x="6" y="19" fill="#31A8FF" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">Ps</text>
    </svg>
  ),
  illustrator: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#330000" />
      <text x="7" y="19" fill="#FF9A00" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">Ai</text>
    </svg>
  ),
  aftereffects: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#00005B" />
      <text x="5.5" y="19" fill="#9999FF" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">Ae</text>
    </svg>
  ),
  indesign: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#2B0017" />
      <text x="7.5" y="19" fill="#FF3366" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">Id</text>
    </svg>
  ),
  davinci: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <circle cx="14" cy="14" r="13" fill="#1C1E24" />
      <path d="M14 6C15.5 8 16 11 14 13C12 11 12.5 8 14 6Z" fill="#E42528" />
      <path d="M21 17C19 18 16 17 15 15C17 14 20 15 21 17Z" fill="#3D77EB" />
      <path d="M8 17C9 15 12 14 13 16C12 18 9 19 8 17Z" fill="#F8BA13" />
    </svg>
  ),
  canva: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <circle cx="14" cy="14" r="13" fill="#00C4CC" />
      <text x="7" y="20" fill="white" fontFamily="Georgia, serif" fontSize="17" fontWeight="bold" fontStyle="italic">C</text>
    </svg>
  ),
  react: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#20232A" />
      <circle cx="14" cy="14" r="2.2" fill="#61DAFB" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#61DAFB" strokeWidth="1.3" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 14 14)" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 14 14)" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <path d="M13.8 5C9.5 5 9.7 6.9 9.7 6.9L9.7 8.8H14.1V9.5H7.9C5.8 9.5 5 11.2 5 13.5C5 15.8 6.2 16.5 7.6 16.5H8.8V14.6C8.8 12.8 10.3 11.4 12.2 11.4H16.6C17.8 11.4 18.8 10.4 18.8 9.1V6.9C18.8 5.6 17.5 5 13.8 5ZM11.6 6.3C12.1 6.3 12.5 6.7 12.5 7.2C12.5 7.7 12.1 8.1 11.6 8.1C11.1 8.1 10.7 7.7 10.7 7.2C10.7 6.7 11.1 6.3 11.6 6.3Z" fill="#3776AB" />
      <path d="M14.2 23C18.5 23 18.3 21.1 18.3 21.1V19.2H13.9V18.5H20.1C22.2 18.5 23 16.8 23 14.5C23 12.2 21.8 11.5 20.4 11.5H19.2V13.4C19.2 15.2 17.7 16.6 15.8 16.6H11.4C10.2 16.6 9.2 17.6 9.2 18.9V21.1C9.2 22.4 10.5 23 14.2 23ZM16.4 21.7C15.9 21.7 15.5 21.3 15.5 20.8C15.5 20.3 15.9 19.9 16.4 19.9C16.9 19.9 17.3 20.3 17.3 20.8C17.3 21.3 16.9 21.7 16.4 21.7Z" fill="#FFD43B" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#F05032" />
      <path d="M19.7 13.1L14.9 8.3C14.5 7.9 13.9 7.9 13.5 8.3L12.3 9.5L13.8 11C14.2 10.9 14.7 11 15 11.3C15.4 11.7 15.5 12.2 15.3 12.7L17.1 14.5C17.6 14.3 18.1 14.4 18.5 14.8C19 15.3 19 16.1 18.5 16.6C18 17.1 17.2 17.1 16.7 16.6C16.3 16.2 16.2 15.6 16.4 15.1L14.7 13.4V16.8C14.8 17 14.8 17.2 14.7 17.4C14.5 18 13.9 18.4 13.3 18.2C12.7 18 12.3 17.4 12.5 16.8C12.6 16.3 13 15.9 13.5 15.9V12.3C13 12.3 12.6 11.9 12.5 11.4C12.3 10.8 12.7 10.2 13.3 10L12 8.7L8.3 12.4C7.9 12.8 7.9 13.4 8.3 13.8L13.1 18.6C13.5 19 14.1 19 14.5 18.6L19.7 13.4C20.1 13 20.1 12.7 19.7 13.1Z" fill="white" />
    </svg>
  ),
  html5: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#E34F26" />
      <path d="M8.2 6.5H19.8L18.7 19.2L14 21.5L9.3 19.2L8.2 6.5Z" fill="#FFF" fillOpacity="0.16" />
      <path d="M10.4 9.5H17.6L17.3 11.8H12.7L12.9 14.1H17.1L16.6 18.2L14 19L11.4 18.2L11.2 16H13.4L13.5 17L14 17.2L14.5 17L14.7 15.8H10.9L10.4 9.5Z" fill="white" />
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1572B6" />
      <path d="M10.2 9.5H17.8L17.4 12.1H13L13.2 14.1H17.2L16.7 18.2L14 19.1L11.3 18.2L11.1 16H13.3L13.4 16.9L14 17.1L14.6 16.9L14.8 15.6H11.1L10.9 13.6H14.9L15.1 11.6H10.4L10.2 9.5Z" fill="white" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#F7DF1E" />
      <text x="6" y="21" fill="#171411" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900">JS</text>
    </svg>
  ),
  reactnative: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#0F172A" />
      <circle cx="14" cy="14" r="2.1" fill="#38BDF8" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#38BDF8" strokeWidth="1.3" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#38BDF8" strokeWidth="1.3" transform="rotate(60 14 14)" />
      <ellipse cx="14" cy="14" rx="9" ry="3.5" fill="none" stroke="#38BDF8" strokeWidth="1.3" transform="rotate(120 14 14)" />
      <rect x="12.2" y="19.5" width="3.6" height="5" rx="0.8" fill="#FFF" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1F3A24" />
      <polygon points="14,5.5 21.5,9.8 21.5,18.2 14,22.5 6.5,18.2 6.5,9.8" fill="none" stroke="#539E43" strokeWidth="2.2" />
      <text x="9" y="17.5" fill="#74D058" fontFamily="system-ui, sans-serif" fontSize="9.5" fontWeight="800">JS</text>
    </svg>
  ),
  alpinejs: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#2D3441" />
      <polygon points="18.2,8.5 23,14 18.2,19.5 13.4,14" fill="#77C1D2" />
      <polygon points="9.8,8.5 16.6,19.5 5,19.5" fill="white" fillOpacity="0.92" />
    </svg>
  ),
  flask: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#171411" />
      <path d="M11.5 6.5H16.5M12.5 6.5V11L8.4 18.5C7.9 19.4 8.5 20.5 9.6 20.5H18.4C19.5 20.5 20.1 19.4 19.6 18.5L15.5 11V6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M10.2 16.5H17.8" stroke="#E8C49A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  fastapi: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <circle cx="14" cy="14" r="13" fill="#009688" />
      <path d="M14.8 6.5L8.8 15.2H13.6L12.6 21.5L19.2 12.6H14.2L14.8 6.5Z" fill="white" />
    </svg>
  ),
  threejs: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#171411" />
      <polygon points="7,7.5 21.5,11.5 10.8,21.5" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="10.8,11.8 17.8,13.6 12.6,18.4" fill="none" stroke="#E8C49A" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  ),
  gsap: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#0E100F" />
      <path d="M19.5 10.2C17.2 8.2 13 8.2 10.5 10.7C8 13.2 8 17.3 10.6 19.6C13.1 21.8 17.6 21.1 19.5 18.2H14.2V15.4H22.2V16.8C22 21.5 17.4 24.4 11.8 23.2C7.4 22.2 5.4 17.5 6.6 12.9C7.8 8.2 12.4 5.5 17.2 6.8C19 7.3 20.4 8.4 21.3 9.7L19.5 10.2Z" fill="#0AE448" />
    </svg>
  ),
  electron: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#2B2E3A" />
      <circle cx="14" cy="14" r="1.9" fill="#9FEAF9" />
      <ellipse cx="14" cy="14" rx="9" ry="4" fill="none" stroke="#9FEAF9" strokeWidth="1.3" transform="rotate(35 14 14)" />
      <ellipse cx="14" cy="14" rx="9" ry="4" fill="none" stroke="#9FEAF9" strokeWidth="1.3" transform="rotate(-35 14 14)" />
    </svg>
  ),
  pytorch: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1F1412" />
      <path d="M18.3 9.7L19.8 8.2C22.4 10.8 22.4 15.2 19.8 18C17.1 20.8 12.6 20.8 9.9 18C7.2 15.2 7.2 10.8 9.9 8L14 4L15.6 5.6L11.5 9.6C9.7 11.4 9.7 14.4 11.5 16.3C13.3 18.1 16.3 18.1 18.1 16.3C19.8 14.5 19.9 11.6 18.3 9.7Z" fill="#EE4C2C" />
      <circle cx="17.2" cy="7.5" r="1.3" fill="#EE4C2C" />
    </svg>
  ),
  scikitlearn: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#FFF8EF" />
      <circle cx="11.5" cy="14.5" r="5.5" fill="#F89939" />
      <circle cx="17.2" cy="12.5" r="4.8" fill="#3499CD" fillOpacity="0.9" />
      <text x="14.2" y="14.8" fill="white" fontFamily="system-ui, sans-serif" fontSize="6.5" fontWeight="800">sk</text>
    </svg>
  ),
  scapy: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#0F172A" />
      <path d="M7 11L14 7L21 11L14 15L7 11Z" fill="#38BDF8" />
      <path d="M7 15.2L14 19.2L21 15.2" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M7 18.8L14 22.5L21 18.8" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  tkinter: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#2563EB" />
      <rect x="6" y="7" width="16" height="14" rx="2" fill="none" stroke="white" strokeWidth="1.6" />
      <path d="M6 11H22" stroke="white" strokeWidth="1.6" />
      <text x="9.5" y="18" fill="white" fontFamily="system-ui, sans-serif" fontSize="7.5" fontWeight="800">Tk</text>
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1E1B18" />
      <path d="M8.5 18.8L10.3 7.2C10.4 6.5 11.3 6.3 11.7 6.9L14 11.2L16.7 8.4C17.1 8 17.8 8.2 17.9 8.8L19.5 18.8L14 22L8.5 18.8Z" fill="#FFCA28" />
      <path d="M14 11.2L19.5 18.8L14 22V11.2Z" fill="#FFA000" />
    </svg>
  ),
  supabase: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1C1C1C" />
      <path d="M15.4 21.8C14.9 22.4 14 22 14 21.2V14.8H20.2C21.1 14.8 21.6 15.8 21 16.5L15.4 21.8Z" fill="#3ECF8E" />
      <path d="M12.6 6.2C13.1 5.6 14 6 14 6.8V13.2H7.8C6.9 13.2 6.4 12.2 7 11.5L12.6 6.2Z" fill="#3ECF8E" fillOpacity="0.72" />
    </svg>
  ),
  sqlite: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#003B57" />
      <ellipse cx="14" cy="9.5" rx="6.5" ry="2.4" fill="none" stroke="#44A8E0" strokeWidth="1.6" />
      <path d="M7.5 9.5V18.5C7.5 19.8 10.4 21 14 21C17.6 21 20.5 19.8 20.5 18.5V9.5" fill="none" stroke="#44A8E0" strokeWidth="1.6" />
      <path d="M7.5 14C7.5 15.3 10.4 16.5 14 16.5C17.6 16.5 20.5 15.3 20.5 14" fill="none" stroke="#8AD3F8" strokeWidth="1.4" />
    </svg>
  ),
  gradio: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#FFF5E8" />
      <path d="M7 11.5L14 7.5L21 11.5L14 15.5L7 11.5Z" fill="#FF7C00" fillOpacity="0.88" />
      <path d="M7 16.5L14 12.5L21 16.5L14 20.5L7 16.5Z" fill="#FFB000" fillOpacity="0.85" />
    </svg>
  ),
  ngrok: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1F1E37" />
      <path d="M7.5 19V11.5C7.5 9.6 9 8 11 8H11.5C13.5 8 15 9.6 15 11.5V16.5C15 18.4 16.5 20 18.5 20H20.5V11" fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="20.5" cy="9.5" r="2" fill="#38BDF8" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#171411" />
      <path d="M14 6.5C9.8 6.5 6.5 9.9 6.5 14.1C6.5 17.5 8.7 20.3 11.7 21.3C12.1 21.4 12.2 21.1 12.2 20.9V19.4C10.1 19.9 9.7 18.4 9.7 18.4C9.4 17.5 8.9 17.3 8.9 17.3C8.2 16.8 8.9 16.8 8.9 16.8C9.7 16.9 10.1 17.6 10.1 17.6C10.8 18.8 11.9 18.4 12.3 18.2C12.4 17.7 12.6 17.4 12.8 17.2C11.1 17 9.4 16.3 9.4 13.4C9.4 12.6 9.7 11.9 10.2 11.4C10.1 11.2 9.8 10.4 10.3 9.3C10.3 9.3 10.9 9.1 12.3 10C12.9 9.8 13.5 9.8 14.1 9.8C14.7 9.8 15.3 9.8 15.9 10C17.3 9.1 17.9 9.3 17.9 9.3C18.4 10.4 18.1 11.2 18 11.4C18.5 11.9 18.8 12.6 18.8 13.4C18.8 16.3 17 17 15.3 17.2C15.6 17.4 15.9 17.9 15.9 18.7V20.9C15.9 21.1 16 21.4 16.4 21.3C19.4 20.3 21.5 17.5 21.5 14.1C21.5 9.9 18.2 6.5 14 6.5Z" fill="white" />
    </svg>
  ),
  chatgpt: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#10A37F" />
      <circle cx="14" cy="14" r="6.2" fill="none" stroke="white" strokeWidth="1.6" strokeDasharray="3.2 1.8" />
      <polygon points="14,9.8 17.6,11.9 17.6,16.1 14,18.2 10.4,16.1 10.4,11.9" fill="none" stroke="white" strokeWidth="1.5" />
    </svg>
  ),
  gemini: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#1A73E8" />
      <path d="M14 6C14.8 10.8 17.2 13.2 22 14C17.2 14.8 14.8 17.2 14 22C13.2 17.2 10.8 14.8 6 14C10.8 13.2 13.2 10.8 14 6Z" fill="white" />
    </svg>
  ),
  claude: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#D97757" />
      <path d="M14 7V21M7.9 10.5L20.1 17.5M20.1 10.5L7.9 17.5" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  ),
  grok: (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <rect width="28" height="28" rx="6.5" fill="#171411" />
      <circle cx="14" cy="14" r="6.2" fill="none" stroke="white" strokeWidth="1.8" />
      <path d="M8.5 19.5L19.5 8.5" stroke="#E8C49A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
};

export const TechIcon = memo(function TechIcon({ name }) {
  return TECH_ICON_ELEMENTS[name] || null;
});
