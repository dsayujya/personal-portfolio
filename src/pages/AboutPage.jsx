import { ArrowUpRight, Eye } from 'lucide-react';
import { profile } from '../data/profile';
import { resume } from '../data/resume';
import { getResumeDownloads } from '../data/resumeFiles';
import { useUI } from '../context/UIContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Tag } from '../components/ui/Tag';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Reveal } from '../components/ui/Reveal';

export function AboutPage() {
  useDocumentTitle(
    `About & Resume — ${profile.name}`,
    resume.summary
  );

  const resumeFiles = getResumeDownloads();
  const primaryResume = resumeFiles[0];
  const { openResume } = useUI();

  return (
    <div className="print-container mx-auto max-w-[var(--container-max)] px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-28">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              About &amp; Resume
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-ink-secondary">
              {profile.role} · {profile.location} · {profile.email} · {profile.phone}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {resume.summary}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            {primaryResume && (
              <>
                <ButtonLink
                  onClick={() => openResume()}
                  variant="primary"
                  className="group"
                >
                  <Eye
                    className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <span>Preview Resume</span>
                </ButtonLink>

                <ButtonLink
                  href={primaryResume.url}
                  external
                  variant="secondary"
                  className="group"
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-ink-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </ButtonLink>
              </>
            )}
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary" className="group">
              <span>Email</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </ButtonLink>
          </div>
        </div>
      </header>

      {/* Background Narrative */}
      <section className="no-print grid grid-cols-1 gap-6 border-b border-border py-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink-primary">
            Engineering Approach
          </h2>
        </div>
        <div className="max-w-[var(--prose-max)] space-y-4 text-base leading-[1.7] text-ink-secondary lg:col-span-8">
          {profile.aboutSnippet.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Experience */}
      <Reveal>
        <section className="border-b border-border py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink-primary">
                Experience
              </h2>
            </div>

            <div className="space-y-10 border-l border-border pl-6 lg:col-span-8">
              {resume.experience.map((job) => (
                <div
                  key={`${job.company}-${job.period}`}
                  className="print-break-inside-avoid relative grid grid-cols-1 gap-3 border-b border-border/80 pb-8 last:border-b-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <span
                    className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
                    aria-hidden="true"
                  />

                  <div className="sm:col-span-4">
                    <div className="font-mono text-xs font-medium text-ink-secondary">
                      {job.period}
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-ink-primary">
                      {job.company}
                    </div>
                    <div className="text-xs text-ink-secondary">{job.location}</div>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-display text-base font-semibold tracking-tight text-ink-primary">
                      {job.role}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {job.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Technical Capabilities (categorized tags, no percentage bars) */}
      <Reveal delay={60}>
        <section className="border-b border-border py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink-primary">
                Technical Skills
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {resume.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="print-break-inside-avoid rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:bg-[var(--card-bg-hover)] hover:shadow-md"
                >
                  <h3 className="font-display text-sm font-semibold tracking-tight text-ink-primary">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Tag key={skill}>{skill}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Education & Certifications */}
      <Reveal delay={80}>
        <section className="py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink-primary">
                Education &amp; Certifications
              </h2>
            </div>

            <div className="space-y-8 lg:col-span-8">
              {resume.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="print-break-inside-avoid flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-primary">
                      {edu.degree} — {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">{edu.details}</p>
                  </div>
                  <span className="font-mono text-xs text-ink-secondary">{edu.period}</span>
                </div>
              ))}

              <div className="print-break-inside-avoid border-t border-border pt-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-secondary">
                  Certifications &amp; Activities
                </h3>
                <ol className="mt-3 divide-y divide-border/70 border-y border-border/70">
                  {resume.certificationsAndActivities.map((item, idx) => (
                    <li
                      key={item.title}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-sm leading-relaxed text-ink-primary"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                        <span>{item.title}</span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-ink-secondary">
                        {item.venue}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
