import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-ink-primary text-bg border border-ink-primary shadow-sm hover:-translate-y-px hover:shadow-md hover:opacity-90 active:translate-y-0',
  secondary:
    'bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] shadow-sm text-ink-primary hover:-translate-y-px hover:shadow-md hover:bg-[var(--glass-bg-hover)] active:translate-y-0',
  accent:
    'bg-accent text-white border border-accent shadow-sm hover:-translate-y-px hover:shadow-md hover:bg-accent-hover hover:border-accent-hover active:translate-y-0',
};

export function ButtonLink({
  to,
  href,
  onClick,
  variant = 'primary',
  children,
  className = '',
  external = false,
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer';
  const combined = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={combined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combined} {...rest}>
      {children}
    </button>
  );
}
