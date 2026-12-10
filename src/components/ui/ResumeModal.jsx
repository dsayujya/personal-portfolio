import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { getResumeDownloads } from '../../data/resumeFiles';

const resumeFiles = getResumeDownloads();

export function ResumeModal({ open, initialKey = null, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open || resumeFiles.length === 0) return;
    if (initialKey) {
      const idx = resumeFiles.findIndex((f) =>
        f.downloadName.toLowerCase().includes(initialKey.toLowerCase())
      );
      setActiveIndex(idx >= 0 ? idx : 0);
    } else {
      setActiveIndex(0);
    }
  }, [open, initialKey]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || resumeFiles.length === 0) return null;

  const activeFile = resumeFiles[activeIndex] || resumeFiles[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--modal-bg)] shadow-2xl backdrop-blur-xl"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <FileText className="h-4 w-4" strokeWidth={1.85} />
            </span>

            {resumeFiles.length > 1 ? (
              <div
                role="tablist"
                aria-label="Select resume version"
                className="inline-flex rounded-lg border border-border bg-surface-subtle p-0.5"
              >
                {resumeFiles.map((file, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={file.downloadName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-ink-primary text-bg shadow-xs'
                          : 'text-ink-secondary hover:text-ink-primary'
                      }`}
                    >
                      {file.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="font-display text-sm font-semibold text-ink-primary">
                Resume Preview
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activeFile.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium text-ink-primary shadow-sm transition-colors duration-150 hover:bg-[var(--glass-bg-hover)] hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                strokeWidth={1.75}
              />
            </a>

            <a
              href={activeFile.url}
              download={activeFile.downloadName}
              aria-label={`Download ${activeFile.downloadName}`}
              title="Download PDF"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1.5 text-xs font-medium text-ink-secondary shadow-sm transition-colors duration-150 hover:bg-[var(--glass-bg-hover)] hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-subtle text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X className="h-4 w-4" strokeWidth={1.85} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Mini-View */}
        <div className="flex-1 bg-surface-subtle/60 p-2 sm:p-3">
          <iframe
            key={activeFile.url}
            src={`${activeFile.url}#toolbar=1&navpanes=0&view=FitH`}
            title={activeFile.label}
            className="h-full w-full rounded-lg border border-border bg-white"
          />
        </div>
      </div>
    </div>
  );
}
