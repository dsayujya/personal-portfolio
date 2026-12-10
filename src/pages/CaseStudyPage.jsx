import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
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

const tocSections = [
  { id: 'context', num: '01', label: 'Context & Constraints' },
  { id: 'architecture', num: '02', label: 'Architecture & Trade-offs' },
  { id: 'challenges', num: '03', label: 'Challenges & Solutions' },
  { id: 'outcomes', num: '04', label: 'Production Impact' },
];

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [activeSection, setActiveSection] = useState('context');
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useDocumentTitle(
    project ? `${project.title} — ${profile.name}` : `Not Found — ${profile.name}`,
    project ? project.cardSummary : undefined
  );

  useEffect(() => {
    if (!project) return;
    setActiveSection('context');
    setCopiedSnippet(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0 }
    );

    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  const handleCopySnippet = async () => {
    if (!project.snippet?.code) return;
    try {
      await navigator.clipboard.writeText(project.snippet.code);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 pt-12 pb-24 sm:px-8 sm:pt-16 sm:pb-28">
      <Link
        to="/#work"
        className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
        <figure className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-sm backdrop-blur-sm sm:p-8">
          <ArchitectureDiagram diagramId={project.diagramId} />
          <figcaption className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {project.diagramCaption}
          </figcaption>
        </figure>
      </section>

      {/* Editorial Monograph Body with Sticky Section Rail */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Case study sections"
            className="sticky top-24 space-y-1 border-l border-border pl-4"
          >
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
              On This Page
            </p>
            {tocSections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`flex items-center gap-2.5 py-1.5 text-xs transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-accent'
                      : 'font-medium text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  <span className="font-mono text-[11px]">{sec.num}</span>
                  <span>{sec.label}</span>
                </a>
              );
            })}
          </nav>
        </aside>

        <div className="space-y-16 lg:col-span-9">
          {/* 01 Context */}
          <Reveal>
            <section id="context" className="scroll-mt-24">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                01 / Context
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary">
                Problem &amp; Constraints
              </h2>
              <div className="mt-5 max-w-[var(--prose-max)] space-y-4 text-base leading-[1.75] text-ink-secondary">
                {project.sections.context.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 02 Architecture & Trade-offs */}
          <Reveal>
            <section id="architecture" className="scroll-mt-24 border-t border-border pt-14">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                02 / Architecture
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary">
                Design &amp; Trade-offs
              </h2>

              <p className="mt-5 max-w-[var(--prose-max)] text-base leading-[1.75] text-ink-secondary">
                {project.sections.architecture.summary}
              </p>

              <div className="mt-6 space-y-4">
                {project.sections.architecture.decisions.map((decision) => (
                  <div
                    key={decision.topic}
                    className="rounded-xl border border-[var(--card-border)] border-l-2 border-l-accent bg-[var(--card-bg)] p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:border-l-accent hover:bg-[var(--card-bg-hover)] hover:shadow-md sm:p-6"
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

              {project.snippet && (
                <div className="mt-6 overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm backdrop-blur-sm">
                  <div className="flex items-center justify-between border-b border-border bg-surface-subtle/70 px-4 py-2.5">
                    <span className="font-mono text-xs font-medium text-ink-secondary">
                      {project.snippet.label}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-[var(--glass-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors duration-150 hover:bg-[var(--glass-bg-hover)] hover:text-ink-primary"
                    >
                      {copiedSnippet ? (
                        <>
                          <Check className="h-3 w-3 text-accent" strokeWidth={2} />
                          <span className="text-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" strokeWidth={1.75} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-primary sm:p-5 sm:text-[13px]">
                    <code>{project.snippet.code}</code>
                  </pre>
                </div>
              )}
            </section>
          </Reveal>

          {/* 03 Challenges */}
          <Reveal>
            <section id="challenges" className="scroll-mt-24 border-t border-border pt-14">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                03 / Deep Dive
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary">
                Challenges &amp; Solutions
              </h2>
              <div className="mt-6 space-y-5">
                {project.sections.challenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-[var(--card-bg-hover)] hover:shadow-md sm:p-6"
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
            <section id="outcomes" className="scroll-mt-24 border-t border-border pt-14">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                04 / Outcomes
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary">
                Production Impact
              </h2>
              <ol className="mt-6 max-w-[var(--prose-max)] divide-y divide-border/80 border-y border-border/80">
                {project.sections.outcomes.map((outcome, idx) => (
                  <li
                    key={outcome}
                    className="flex items-baseline gap-4 py-4 text-base leading-relaxed text-ink-secondary"
                  >
                    <span className="font-mono text-xs font-medium text-accent">
                      0{idx + 1}
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        </div>
      </div>

      <ProjectPagination prev={prev} next={next} />
    </article>
  );
}
