import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SocialLinks } from '../ui/SocialLinks';

export function AboutSnippet() {
  const { aboutSnippet } = profile;

  return (
    <section
      aria-labelledby="about-snippet-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4" y={16}>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              {aboutSnippet.eyebrow}
            </p>
            <h2
              id="about-snippet-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl"
            >
              {aboutSnippet.lead}
            </h2>
          </Reveal>

          <Reveal className="space-y-6 lg:col-span-8" delay={100} y={16}>
            <div className="max-w-[var(--prose-max)] space-y-4 text-base leading-[1.7] text-ink-secondary">
              {aboutSnippet.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ol className="max-w-[var(--prose-max)] divide-y divide-border/80 border-y border-border/80">
              {aboutSnippet.principles.map((principle, idx) => (
                <li
                  key={principle}
                  className="group flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-ink-primary"
                >
                  <span className="font-mono text-xs font-medium text-accent transition-transform duration-150 group-hover:translate-x-0.5">
                    0{idx + 1}
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>Read full background &amp; resume</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>

              <SocialLinks variant="pills" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
