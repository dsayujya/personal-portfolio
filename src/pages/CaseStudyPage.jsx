import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Tag } from '../components/ui/Tag';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Reveal } from '../components/ui/Reveal';
import { MetricsStrip } from '../components/work/MetricsStrip';
import { ArchitectureDiagram } from '../components/work/ArchitectureDiagram';
import { ProjectPagination } from '../components/work/ProjectPagination';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useDocumentTitle(
    project ? `${project.title} — ${profile.name}` : `Not Found — ${profile.name}`,
    project ? project.cardSummary : undefined
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 pt-12 pb-24 sm:px-8 sm:pt-16 sm:pb-28">
      <Link
        to="/#work"
        className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
          strokeWidth={1.75}
        />
        <span>Back to Selected Work</span>
      </Link>

      <header className="mt-8 border-b border-border pb-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-ink-secondary">
          <span className="font-mono text-accent">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span>{project.domain}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.timeline}</span>
        </div>

        <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {project.cardSummary}
        </p>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-ink-secondary">
              Role: <strong className="font-medium text-ink-primary">{project.role}</strong>
            </span>
            <span className="text-border-strong" aria-hidden="true">
              |
            </span>
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          {(project.links.github || project.links.live) && (
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.github && (
                <ButtonLink href={project.links.github} external variant="secondary">
                  <span>Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.75} />
                </ButtonLink>
              )}
              {project.links.live && (
                <ButtonLink href={project.links.live} external variant="primary">
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      </header>

      <section aria-label="Key metrics" className="mt-10">
        <MetricsStrip metrics={project.metrics} />
      </section>

      <section aria-label="System architecture diagram" className="mt-10">
        <figure className="rounded-xl border border-white/75 bg-white/75 p-5 shadow-sm backdrop-blur-sm sm:p-8">
          <ArchitectureDiagram diagramId={project.diagramId} />
          <figcaption className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {project.diagramCaption}
          </figcaption>
        </figure>
      </section>

      <div className="mt-16 space-y-16">
        {/* 01 Context */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                01 / Context
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">
                Problem &amp; Constraints
              </h2>
            </div>
            <div className="max-w-[var(--prose-max)] space-y-4 text-base leading-[1.7] text-ink-secondary lg:col-span-8">
              {project.sections.context.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 02 Architecture & Trade-offs */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 border-t border-border pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                02 / Architecture
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">
                Design &amp; Trade-offs
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <p className="max-w-[var(--prose-max)] text-base leading-[1.7] text-ink-secondary">
                {project.sections.architecture.summary}
              </p>

              <div className="space-y-4">
                {project.sections.architecture.decisions.map((decision) => (
                  <div
                    key={decision.topic}
                    className="rounded-xl border border-white/75 bg-white/75 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/90 hover:shadow-md sm:p-6"
                  >
                    <div className="font-mono text-xs font-medium uppercase tracking-wider text-ink-secondary">
                      {decision.topic}
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <div className="text-xs font-medium text-accent">Chosen Approach</div>
                        <p className="mt-1 text-sm font-medium text-ink-primary">
                          {decision.chosen}
                        </p>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-ink-secondary">
                          Alternative Considered
                        </div>
                        <p className="mt-1 text-sm text-ink-secondary">{decision.rejected}</p>
                      </div>
                    </div>
                    <p className="mt-4 border-t border-border pt-3.5 text-sm leading-relaxed text-ink-secondary">
                      {decision.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 03 Challenges */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 border-t border-border pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                03 / Deep Dive
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">
                Challenges &amp; Solutions
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              {project.sections.challenges.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/75 bg-white/75 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/90 hover:shadow-md sm:p-6"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink-primary">
                    {item.title}
                  </h3>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-secondary">
                    <p>
                      <strong className="font-medium text-ink-primary">Bottleneck: </strong>
                      {item.problem}
                    </p>
                    <p>
                      <strong className="font-medium text-ink-primary">Resolution: </strong>
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 04 Outcomes */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 border-t border-border pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                04 / Outcomes
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">
                Production Impact
              </h2>
            </div>
            <div className="max-w-[var(--prose-max)] lg:col-span-8">
              <ul className="space-y-3">
                {project.sections.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-base leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>
      </div>

      <ProjectPagination prev={prev} next={next} />
    </article>
  );
}
