import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { ScrollProgress } from './ScrollProgress';

export function Navbar() {
  const { pathname } = useLocation();
  const isWorkActive = pathname.startsWith('/work');

  const navLinkBase =
    'relative py-1 text-sm font-medium transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm';

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/45 shadow-sm backdrop-blur-md">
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

        <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-7">
          <Link
            to="/#work"
            className={`${navLinkBase} ${
              isWorkActive
                ? 'text-accent'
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
                  ? 'text-accent'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`
            }
          >
            About
          </NavLink>

          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-1 rounded-md border border-white/60 bg-white/45 px-3 py-1.5 text-xs font-medium text-ink-primary shadow-sm backdrop-blur-md transition-all duration-150 hover:-translate-y-px hover:bg-white/75 hover:text-accent hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
