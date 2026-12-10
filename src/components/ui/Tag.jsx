export function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium tracking-tight text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:bg-white/80 hover:text-ink-primary ${className}`}
    >
      {children}
    </span>
  );
}
