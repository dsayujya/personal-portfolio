import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function ProjectPagination({ prev, next }) {
  return (
    <nav
      aria-label="Case study pagination"
      className="mt-20 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          to={`/work/${prev.slug}`}
          className="group flex flex-col justify-between rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:bg-[var(--card-bg-hover)] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-secondary">
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            Previous Case Study
          </span>
          <span className="mt-3 font-display text-base font-semibold tracking-tight text-ink-primary group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={`/work/${next.slug}`}
          className="group flex flex-col justify-between rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 text-left shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:bg-[var(--card-bg-hover)] hover:shadow-md sm:text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-secondary sm:justify-end">
            Next Case Study
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </span>
          <span className="mt-3 font-display text-base font-semibold tracking-tight text-ink-primary group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
