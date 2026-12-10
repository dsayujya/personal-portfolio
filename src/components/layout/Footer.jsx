import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { profile } from '../../data/profile';
import { SocialLinks } from '../ui/SocialLinks';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[var(--container-max)] px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <p className="font-display text-sm font-semibold tracking-tight text-ink-primary">
              {profile.name}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
              {profile.availability}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-sm text-sm font-medium text-ink-primary underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2 py-1 text-xs font-medium text-ink-secondary shadow-sm backdrop-blur-md transition-colors duration-150 hover:bg-[var(--glass-bg-hover)] hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {copied ? (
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
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              <Link
                to="/#work"
                className="text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
              >
                Selected Work
              </Link>
              <Link
                to="/about"
                className="text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
              >
                About &amp; Resume
              </Link>
            </div>
            <SocialLinks variant="pills" />
            <p className="text-xs text-ink-secondary">
              © {new Date().getFullYear()} {profile.name}. {profile.footerNote}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
