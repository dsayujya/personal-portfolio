import { ArrowDown, ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { ButtonLink } from '../ui/ButtonLink';
import { CipherText } from '../ui/CipherText';
import { SocialLinks } from '../ui/SocialLinks';

export function HeroSection() {
  const scrollToWork = (event) => {
    const el = document.getElementById('work');
    if (el) {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section className="mx-auto max-w-[var(--container-max)] px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
      <div className="max-w-3xl">
        <div
          style={{ animationDelay: '0ms' }}
          className="animate-hero-rise inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 py-1 text-xs font-medium text-ink-secondary shadow-sm backdrop-blur-md transition-all duration-150 hover:bg-[var(--glass-bg-hover)]"
        >
          <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
            <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-accent" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span>{profile.availability}</span>
        </div>

        <div
          style={{ animationDelay: '90ms' }}
          className="animate-hero-rise mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1"
        >
          <p className="font-display text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-[1.75rem]">
            {profile.name}
          </p>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
            {profile.role}
          </span>
        </div>

        <h1
          style={{ animationDelay: '150ms' }}
          className="animate-hero-rise mt-3 font-display text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink-primary sm:text-[2.125rem] lg:text-[2.375rem] lg:leading-[1.15]"
        >
          <CipherText text={profile.headline} />
        </h1>

        <p
          style={{ animationDelay: '260ms' }}
          className="animate-hero-rise mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]"
        >
          {profile.subheadline}
        </p>

        <div
          style={{ animationDelay: '340ms' }}
          className="animate-hero-rise mt-6 flex flex-wrap items-center gap-3.5"
        >
          <ButtonLink href="#work" onClick={scrollToWork} variant="primary" className="group active:scale-[0.98]">
            <span>Selected Work</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
              strokeWidth={1.75}
            />
          </ButtonLink>

          <ButtonLink to="/about" variant="secondary" className="group active:scale-[0.98]">
            <span>About &amp; Resume</span>
            <ArrowRight
              className="h-4 w-4 text-ink-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-primary"
              strokeWidth={1.75}
            />
          </ButtonLink>

          <span className="hidden h-5 w-px bg-border-strong/70 sm:inline-block" aria-hidden="true" />

          <SocialLinks variant="icons" />
        </div>
      </div>
    </section>
  );
}
