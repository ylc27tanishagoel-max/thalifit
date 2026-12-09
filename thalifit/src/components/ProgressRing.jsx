export default function ProgressRing({ value, target }) {
  const pct = target > 0 ? Math.min(1, value / target) : 0;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * pct;
  const done = target > 0 && value >= target;

  return (
    <div className="ring-wrap" role="img" aria-label={`${value} of ${target} grams of protein today`}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--cream-dark)" strokeWidth="14" />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={done ? 'var(--green)' : 'var(--orange)'}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          transform="rotate(-90 80 80)"
        />
      </svg>
      <div className="ring-center">
        <span className="ring-value">{Math.round(value)}</span>
        <span className="ring-unit">of {target ? `${target} g` : '-- g'}</span>
      </div>
    </div>
  );
}
