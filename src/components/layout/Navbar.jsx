import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Moon, Search, Sun } from 'lucide-react';
import { profile } from '../../data/profile';
import { ScrollProgress } from './ScrollProgress';

export function Navbar({ onOpenCommand, isDark, onToggleTheme }) {
  const { pathname } = useLocation();
  const isWorkActive = pathname.startsWith('/work');

  const navLinkBase =
    'relative py-1 text-sm font-medium transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-sm backdrop-blur-md transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink-primary focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="font-display text-base font-bold tracking-tight text-ink-primary">
            {profile.name}
          </span>
          <span className="hidden text-xs font-medium text-ink-secondary sm:inline">
            / {profile.role}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3.5 sm:gap-5">
          <Link
            to="/#work"
            className={`${navLinkBase} ${
              isWorkActive
                ? 'text-accent after:scale-x-100'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Work
          </Link>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'text-accent after:scale-x-100'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`
            }
          >
            About
          </NavLink>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick navigation menu"
            title="Quick Jump (Ctrl/Cmd + K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-secondary shadow-sm backdrop-blur-md transition-all duration-150 hover:-translate-y-px hover:bg-[var(--glass-bg-hover)] hover:text-ink-primary hover:shadow-md active:translate-y-0 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Search className="h-3 w-3" strokeWidth={1.75} />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] text-ink-secondary shadow-sm backdrop-blur-md transition-all duration-150 hover:-translate-y-px hover:bg-[var(--glass-bg-hover)] hover:text-ink-primary hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.85} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.85} />
            )}
          </button>

          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-1 rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium text-ink-primary shadow-sm backdrop-blur-md transition-all duration-150 hover:-translate-y-px hover:bg-[var(--glass-bg-hover)] hover:text-accent hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" strokeWidth={1.75} />
          </a>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
