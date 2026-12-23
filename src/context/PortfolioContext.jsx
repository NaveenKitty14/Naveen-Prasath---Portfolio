import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  STORAGE_DATA_KEY,
  STORAGE_CONFIG_KEY,
  getInitialPortfolioState,
  getEffectiveCmsConfig,
  mergePortfolioData,
  fetchRemotePortfolioPayload,
  deepClone
} from '../utils/cmsSync';
import { INITIAL_PORTFOLIO_DATA as BASE_DATA } from '../data/portfolioData';

const PortfolioContext = createContext(null);
const THEME_STORAGE_KEY = 'NP_THEME_V1';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'blue' ? 'blue' : 'midnight';
  } catch (_) {
    return 'midnight';
  }
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => getInitialPortfolioState());
  const [cmsConfig, setCmsConfig] = useState(() => getEffectiveCmsConfig());
  const [theme, setTheme] = useState(() => getInitialTheme());
  const [caseStudyId, setCaseStudyId] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [skillModalState, setSkillModalState] = useState(null); // { idx, iconKey }
  const [contactDraftMessage, setContactDraftMessage] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  const copyToClipboard = useCallback((text, successMsg) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || 'Copied to clipboard!'),
        () => showToast('Could not copy automatically')
      );
      return;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard!');
    } catch (_) {
      showToast('Could not copy automatically');
    }
    temp.remove();
  }, [showToast]);

  // Background cloud sync when Firebase / Supabase / JSON provider is active
  useEffect(() => {
    let active = true;
    fetchRemotePortfolioPayload(cmsConfig)
      .then((remote) => {
        if (!active || !remote || typeof remote !== 'object') return;
        setData((prev) => {
          const merged = mergePortfolioData(BASE_DATA, remote);
          if (JSON.stringify(merged) === JSON.stringify(prev)) return prev;
          try {
            localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(merged));
          } catch (_) {
            // Ignore quota errors
          }
          return merged;
        });
      })
      .catch((err) => {
        console.warn('CMS live sync skipped:', err.message);
      });
    return () => { active = false; };
  }, [cmsConfig]);

  // Persist & apply 2-theme switcher ('midnight' | 'blue')
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'blue' ? '#093E78' : '#12063B');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'midnight' ? 'blue' : 'midnight'));
  }, []);

  // Lock body scroll smoothly whenever any modal is open
  const anyModalOpen = Boolean(caseStudyId || cvOpen || cmdOpen || skillModalState);
  useEffect(() => {
    document.body.classList.toggle('modal-open', anyModalOpen);
    return () => document.body.classList.remove('modal-open');
  }, [anyModalOpen]);

  const savePortfolioData = useCallback((nextData) => {
    const clean = mergePortfolioData(BASE_DATA, nextData);
    setData(clean);
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(clean));
    return clean;
  }, []);

  const updateCmsConfig = useCallback((nextCfg) => {
    setCmsConfig(nextCfg);
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(nextCfg));
  }, []);

  const resetPortfolioData = useCallback(() => {
    localStorage.removeItem(STORAGE_DATA_KEY);
    const fresh = deepClone(BASE_DATA);
    setData(fresh);
    return fresh;
  }, []);

  const openCaseStudy = useCallback((id) => setCaseStudyId(id), []);
  const closeCaseStudy = useCallback(() => setCaseStudyId(null), []);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const openCmd = useCallback(() => setCmdOpen(true), []);
  const closeCmd = useCallback(() => setCmdOpen(false), []);
  const openSkillModal = useCallback((idx, iconKey) => setSkillModalState({ idx, iconKey }), []);
  const closeSkillModal = useCallback(() => setSkillModalState(null), []);

  const closeAllModals = useCallback(() => {
    setCaseStudyId(null);
    setCvOpen(false);
    setCmdOpen(false);
    setSkillModalState(null);
  }, []);

  const value = useMemo(() => ({
    data,
    cmsConfig,
    theme,
    setTheme,
    toggleTheme,
    savePortfolioData,
    updateCmsConfig,
    resetPortfolioData,
    caseStudyId,
    openCaseStudy,
    closeCaseStudy,
    cvOpen,
    openCv,
    closeCv,
    cmdOpen,
    openCmd,
    closeCmd,
    skillModalState,
    openSkillModal,
    closeSkillModal,
    closeAllModals,
    contactDraftMessage,
    setContactDraftMessage,
    toast,
    showToast,
    copyToClipboard
  }), [
    data, cmsConfig, theme, toggleTheme, savePortfolioData, updateCmsConfig, resetPortfolioData,
    caseStudyId, openCaseStudy, closeCaseStudy, cvOpen, openCv, closeCv,
    cmdOpen, openCmd, closeCmd, skillModalState, openSkillModal, closeSkillModal,
    closeAllModals, contactDraftMessage, toast, showToast, copyToClipboard
  ]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
