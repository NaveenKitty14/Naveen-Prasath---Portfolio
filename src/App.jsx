import React, { Component, Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import PortfolioPage from './pages/PortfolioPage';
import ProjectsArchivePage from './pages/ProjectsArchivePage';

const AdminStudioPage = lazy(() => import('./pages/AdminStudioPage'));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));
const CvModal = lazy(() => import('./components/CvModal'));
const CommandPaletteModal = lazy(() => import('./components/CommandPaletteModal'));
const SkillModal = lazy(() => import('./components/SkillModal'));

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    const msg = String(err?.message || '');
    const isChunkErr = /Loading chunk|dynamically imported module|Importing a module script failed/i.test(msg);
    const key = 'np_chunk_reload_done';
    if (isChunkErr && !sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, background: 'linear-gradient(90deg, #093E78 0%, #0B0B0C 100%)', color: '#F8FAFC', fontFamily: 'Poppins, system-ui, sans-serif', padding: 24, textAlign: 'center' }}>
          <h2 style={{ fontSize: 22, margin: 0 }}>New version available</h2>
          <p style={{ fontSize: 14, color: '#CBD5E1', margin: 0 }}>Click below to refresh and load the latest portfolio update.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ marginTop: 6, padding: '10px 22px', borderRadius: 999, border: 'none', background: '#C7F52E', color: '#0B0B0C', fontWeight: 700, cursor: 'pointer' }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppModalsAndShortcuts() {
  const {
    caseStudyId,
    cvOpen,
    cmdOpen,
    skillModalState,
    openCmd,
    closeCmd,
    closeAllModals
  } = usePortfolio();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (isAdminRoute) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdOpen) closeCmd();
        else openCmd();
      } else if (e.key === 'Escape') {
        closeAllModals();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isAdminRoute, cmdOpen, openCmd, closeCmd, closeAllModals]);

  if (isAdminRoute) return null;

  return (
    <Suspense fallback={null}>
      {caseStudyId && <CaseStudyModal />}
      {cvOpen && <CvModal />}
      {cmdOpen && <CommandPaletteModal />}
      {skillModalState && <SkillModal />}
    </Suspense>
  );
}

function PageFallback() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(90deg, #093E78 0%, #0B0B0C 100%)', color: '#E2E8F0', fontSize: 14 }}>
      Loading...
    </div>
  );
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL === './'
    ? undefined
    : import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  return (
    <AppErrorBoundary>
      <BrowserRouter basename={routerBase}>
        <PortfolioProvider>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<PortfolioPage />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/projects" element={<ProjectsArchivePage />} />
              <Route path="/projects.html" element={<ProjectsArchivePage />} />
              <Route path="/admin" element={<AdminStudioPage />} />
              <Route path="/admin.html" element={<AdminStudioPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <AppModalsAndShortcuts />
        </PortfolioProvider>
      </BrowserRouter>
    </AppErrorBoundary>
  );
}
