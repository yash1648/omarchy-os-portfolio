import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/lib/theme';
import { useTheme } from '@/lib/themeContext';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { HomePage } from '@/pages/HomePage';
import NotFound from '@/pages/NotFound';

const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectCaseStudyPage = lazy(() =>
  import('@/pages/ProjectCaseStudyPage').then((m) => ({ default: m.ProjectCaseStudyPage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ExperiencePage = lazy(() =>
  import('@/pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const ResumePage = lazy(() =>
  import('@/pages/ResumePage').then((m) => ({ default: m.ResumePage }))
);
const WritingPage = lazy(() =>
  import('@/pages/WritingPage').then((m) => ({ default: m.WritingPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const DesktopPage = lazy(() => import('@/pages/DesktopPage'));

const RouteFallback: React.FC = () => (
  <div className="mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-4 py-16">
    <p className="font-mono text-xs text-muted-foreground">Loading...</p>
  </div>
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const ThemedToaster: React.FC = () => {
  const { resolvedTheme } = useTheme();
  return <Toaster theme={resolvedTheme} position="bottom-right" richColors />;
};

const RoutedBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
};

const App: React.FC = () => (
  <ThemeProvider>
    <ThemedToaster />
    <BrowserRouter>
      <ScrollToTop />
      <RoutedBoundary>
        <Routes>
          <Route
            path="/desktop"
            element={
              <Suspense fallback={<RouteFallback />}>
                <DesktopPage />
              </Suspense>
            }
          />
          <Route
            path="/"
            element={
              <SiteLayout>
                <HomePage />
              </SiteLayout>
            }
          />
          <Route
            path="/projects"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <ProjectsPage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <ProjectCaseStudyPage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/about"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <AboutPage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/experience"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <ExperiencePage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/resume"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <ResumePage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/writing"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <WritingPage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <SiteLayout>
                <Suspense fallback={<RouteFallback />}>
                  <ContactPage />
                </Suspense>
              </SiteLayout>
            }
          />
          <Route
            path="*"
            element={
              <SiteLayout>
                <NotFound />
              </SiteLayout>
            }
          />
        </Routes>
      </RoutedBoundary>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
