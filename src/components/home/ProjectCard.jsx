import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Tag } from '../ui/Tag';
import { ArchitectureDiagram } from '../work/ArchitectureDiagram';

export function ProjectCard({ project }) {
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
      className="group relative overflow-hidden rounded-xl border border-white/75 bg-white/75 shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-white hover:bg-white/90 hover:shadow-md"
    >
      {/* Subtle pointer-tracked frosted specular sheen */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(420px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(37, 99, 235, 0.055), rgba(255, 255, 255, 0.5) 40%, transparent 72%)',
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <Link
        to={`/work/${project.slug}`}
        className="relative z-10 grid grid-cols-1 gap-6 rounded-xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-secondary">
              <span className="font-mono text-accent">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>

            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink-primary transition-colors duration-150 group-hover:text-accent sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.cardSummary}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="font-mono text-xs font-medium text-ink-primary tabular-nums">
                {project.heroMetric}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                <span>Case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-border/80 bg-white/60 p-4 transition-colors duration-200 group-hover:border-border-strong group-hover:bg-white/90 sm:p-5 lg:col-span-5">
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            <ArchitectureDiagram diagramId={project.diagramId} compact />
          </div>
        </div>
      </Link>
    </article>
  );
}
