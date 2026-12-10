import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollManager } from './ScrollManager';
import { PastelMeshBackground } from './PastelMeshBackground';
import { CursorGlow } from './CursorGlow';
import { CommandMenu } from './CommandMenu';

export function Layout({ children }) {
  const { pathname } = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleGlobalKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="relative isolate flex min-h-screen flex-col text-ink-primary antialiased">
      <PastelMeshBackground />
      <CursorGlow />
      <ScrollManager />
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
      <main id="main-content" className="flex-1">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
