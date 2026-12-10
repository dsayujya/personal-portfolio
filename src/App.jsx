import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div
      className="mx-auto max-w-[var(--container-max)] px-5 py-24 sm:px-8"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="h-4 w-24 rounded bg-surface-subtle" />
      <div className="mt-4 h-9 w-2/3 max-w-lg rounded bg-surface-subtle" />
      <div className="mt-4 h-5 w-1/2 max-w-md rounded bg-surface-subtle" />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resume" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
