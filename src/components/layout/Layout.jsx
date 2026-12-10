import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollManager } from './ScrollManager';
import { PastelMeshBackground } from './PastelMeshBackground';
import { CursorGlow } from './CursorGlow';

export function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="relative isolate flex min-h-screen flex-col text-ink-primary antialiased">
      <PastelMeshBackground />
      <CursorGlow />
      <ScrollManager />
      <Navbar />
      <main id="main-content" className="flex-1">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
