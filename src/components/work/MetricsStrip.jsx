import { AnimatedMetric } from '../ui/AnimatedMetric';

export function MetricsStrip({ metrics }) {
  return (
    <div className="grid grid-cols-1 divide-y divide-border rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="px-6 py-5 transition-colors duration-150 hover:bg-[var(--card-bg-hover)]"
        >
          <div className="font-display text-2xl font-semibold tracking-tight text-ink-primary tabular-nums sm:text-3xl">
            <AnimatedMetric value={metric.value} />
          </div>
          <div className="mt-1 text-sm text-ink-secondary">{metric.label}</div>
        </div>
      ))}
    </div>
  );
}
