import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import PortfolioPage from './pages/PortfolioPage';

const ProjectsArchivePage = lazy(() => import('./pages/ProjectsArchivePage'));
const AdminStudioPage = lazy(() => import('./pages/AdminStudioPage'));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));
const CvModal = lazy(() => import('./components/CvModal'));
const CommandPaletteModal = lazy(() => import('./components/CommandPaletteModal'));
const SkillModal = lazy(() => import('./components/SkillModal'));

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
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #12063B 0%, #050507 50%, #09555C 100%)', color: '#E2E8F0', fontSize: 14 }}>
      Loading...
    </div>
  );
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL === './'
    ? undefined
    : import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  return (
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
  );
}
