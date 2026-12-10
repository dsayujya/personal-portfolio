import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ButtonLink } from '../components/ui/ButtonLink';

export function NotFoundPage() {
  useDocumentTitle(`Page Not Found — ${profile.name}`);

  return (
    <section className="mx-auto max-w-[var(--container-max)] px-5 py-28 sm:px-8 sm:py-36">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
        Route not found
      </h1>
      <p className="mt-3 max-w-md text-base text-ink-secondary">
        The case study or page you requested does not exist or may have moved.
      </p>
      <div className="mt-8">
        <ButtonLink to="/" variant="primary">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Return Home</span>
        </ButtonLink>
      </div>
    </section>
  );
}
