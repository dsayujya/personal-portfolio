import { projects } from '../../data/projects';
import { Reveal } from '../ui/Reveal';
import { ProjectCard } from './ProjectCard';

export function SelectedWorkSection() {
  const [featuredProject, ...secondaryProjects] = projects;

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-16 border-t border-border"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24">
        <Reveal y={14}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                Selected Work
              </p>
              <h2
                id="selected-work-heading"
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl"
              >
                Engineering Case Studies
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-secondary">
              Three full-stack, SQL, and applied ML systems detailing architectural trade-offs, bottlenecks, and measurable outcomes.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 space-y-6">
          {featuredProject && (
            <Reveal y={18}>
              <ProjectCard project={featuredProject} featured />
            </Reveal>
          )}

          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {secondaryProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={(idx + 1) * 90} y={20} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
