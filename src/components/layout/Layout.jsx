import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { UIProvider } from '../../context/UIContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollManager } from './ScrollManager';
import { PastelMeshBackground } from './PastelMeshBackground';
import { CursorGlow } from './CursorGlow';
import { CommandMenu } from './CommandMenu';
import { ResumeModal } from '../ui/ResumeModal';

export function Layout({ children }) {
  const { pathname } = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeState, setResumeState] = useState({ open: false, initialKey: null });
  const { isDark, toggleTheme } = useTheme();

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const openResume = useCallback((initialKey = null) => {
    setResumeState({ open: true, initialKey });
  }, []);

  const uiValue = useMemo(
    () => ({ openCommand, openResume }),
    [openCommand, openResume]
  );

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
    <UIProvider value={uiValue}>
      <div className="relative isolate flex min-h-screen flex-col text-ink-primary antialiased">
        <PastelMeshBackground />
        <CursorGlow />
        <ScrollManager />
        <Navbar
          onOpenCommand={openCommand}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
        <CommandMenu
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenResume={openResume}
        />
        <ResumeModal
          open={resumeState.open}
          initialKey={resumeState.initialKey}
          onClose={() => setResumeState({ open: false, initialKey: null })}
        />
        <main id="main-content" className="flex-1">
          <div key={pathname} className="animate-page-enter">
            {children}
          </div>
        </main>
        <Footer />
      </div>
    </UIProvider>
  );
}
