import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  FileText,
  Home,
  Layers,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { getResumeDownloads } from '../../data/resumeFiles';

export function CommandMenu({ open, onClose, isDark, onToggleTheme, onOpenResume }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const resumeFiles = useMemo(() => getResumeDownloads(), []);

  const allItems = useMemo(() => {
    const navItems = [
      {
        id: 'home',
        group: 'Navigate',
        label: 'Home',
        hint: '/',
        icon: Home,
        action: () => navigate('/'),
      },
      {
        id: 'about',
        group: 'Navigate',
        label: 'About & Resume',
        hint: '/about',
        icon: User,
        action: () => navigate('/about'),
      },
    ];

    const projectItems = projects.map((project) => ({
      id: `work-${project.slug}`,
      group: 'Case Studies',
      label: project.title,
      hint: null,
      icon: Layers,
      action: () => navigate(`/work/${project.slug}`),
    }));

    const actionItems = [
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: isDark ? Sun : Moon,
        action: () => onToggleTheme(),
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied email address' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        keepOpen: true,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
        },
      },
      ...(resumeFiles.length > 0
        ? [
            {
              id: 'preview-resume',
              group: 'Actions',
              label: 'Preview Resume (Mini-View)',
              hint: 'Modal',
              icon: Eye,
              action: () => onOpenResume(),
            },
          ]
        : []),
      ...resumeFiles.map((file) => ({
        id: `open-${file.downloadName}`,
        group: 'Actions',
        label: `Open ${file.label}`,
        hint: 'New Tab',
        icon: ArrowUpRight,
        action: () => window.open(file.url, '_blank', 'noopener,noreferrer'),
      })),
      {
        id: 'github',
        group: 'Links',
        label: 'GitHub Profile',
        hint: 'github.com/dsayujya',
        icon: FileText,
        external: true,
        action: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'LinkedIn Profile',
        hint: 'linkedin.com',
        icon: ArrowUpRight,
        external: true,
        action: () => window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [navigate, resumeFiles, copiedEmail, isDark, onToggleTheme, onOpenResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
        return;
      }
      if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        const chosen = filtered[activeIndex];
        chosen.action();
        if (!chosen.keepOpen) onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command menu"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[14vh] backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--modal-bg)] shadow-xl backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-border/80 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a case study, page, or action..."
            className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/70 focus:outline-none"
          />
          <kbd className="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-ink-secondary">
              No matching pages or actions.
            </p>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.action();
                        if (!item.keepOpen) onClose();
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-100 ${
                        isActive
                          ? 'bg-accent-subtle text-ink-primary'
                          : 'text-ink-secondary hover:bg-surface-subtle/60'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-accent' : 'text-ink-secondary'
                          }`}
                          strokeWidth={1.75}
                        />
                        <span className="truncate text-sm font-medium text-ink-primary">
                          {item.label}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        {item.hint && (
                          <span className="hidden font-mono text-[11px] text-ink-secondary sm:inline">
                            {item.hint}
                          </span>
                        )}
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-opacity duration-100 ${
                            isActive ? 'text-accent opacity-100' : 'opacity-0'
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border/80 bg-surface-subtle/50 px-4 py-2 font-mono text-[11px] text-ink-secondary">
          <span>↑↓ navigate · ↵ select</span>
          <span>Ctrl / ⌘ + K</span>
        </div>
      </div>
    </div>
  );
}
