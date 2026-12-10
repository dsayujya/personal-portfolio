import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Tag } from '../ui/Tag';
import { ArchitectureDiagram } from '../work/ArchitectureDiagram';

export function ProjectCard({ project, featured = false }) {
  const cardRef = useRef(null);
  const rafRef = useRef(0);

  const handlePointerMove = (event) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      card.style.setProperty('--card-mx', `${x}px`);
      card.style.setProperty('--card-my', `${y}px`);
    });
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-[var(--card-bg-hover)] hover:shadow-md"
    >
      {/* Pointer-tracked frosted specular sheen */}
      <div
        aria-hidden="true"
        style={{
          background: 'var(--card-spotlight)',
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {featured ? (
        <div className="relative z-10 grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-secondary">
                <span className="font-mono text-accent">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>Featured Case Study</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>

              <Link
                to={`/work/${project.slug}`}
                className="mt-3 block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink-primary transition-colors duration-150 group-hover:text-accent sm:text-2xl">
                  {project.title}
                </h3>
              </Link>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {project.cardSummary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <span className="font-mono text-xs font-medium text-ink-primary tabular-nums">
                {project.heroMetric}
              </span>

              <div className="flex items-center gap-4">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}
                <Link
                  to={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                >
                  <span>Case study</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            </div>
          </div>

          <Link
            to={`/work/${project.slug}`}
            aria-label={`Inspect ${project.title} architecture diagram`}
            className="block overflow-hidden rounded-lg border border-border/80 bg-[var(--diagram-bg)] p-4 transition-colors duration-200 group-hover:border-border-strong group-hover:bg-surface sm:p-5 lg:col-span-5"
          >
            <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
              <ArchitectureDiagram diagramId={project.diagramId} compact />
            </div>
          </Link>
        </div>
      ) : (
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-secondary">
              <div className="flex items-center gap-2">
                <span className="font-mono text-accent">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.domain}</span>
              </div>
              <span className="font-mono text-[11px]">{project.year}</span>
            </div>

            <Link
              to={`/work/${project.slug}`}
              className="mt-4 block overflow-hidden rounded-lg border border-border/80 bg-[var(--diagram-bg)] p-3.5 transition-colors duration-200 group-hover:border-border-strong group-hover:bg-surface"
            >
              <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <ArchitectureDiagram diagramId={project.diagramId} compact />
              </div>
            </Link>

            <Link
              to={`/work/${project.slug}`}
              className="mt-5 block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink-primary transition-colors duration-150 group-hover:text-accent">
                {project.title}
              </h3>
            </Link>

            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              {project.cardSummary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <span className="font-mono text-xs font-medium text-ink-primary tabular-nums">
              {project.heroMetric}
            </span>

            <div className="flex items-center gap-3.5">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              )}
              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                <span>Case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
