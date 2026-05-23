export function RatingStars({
  value,
  count,
}: {
  value: number;
  count?: number;
}) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Rated ${value} of 5`}>
      <span className="relative inline-block text-sm leading-none">
        <span className="text-gray-300">★★★★★</span>
        <span
          className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400"
          style={{ width: `${pct}%` }}
        >
          ★★★★★
        </span>
      </span>
      {count !== undefined && count > 0 && (
        <span className="text-xs text-gray-500">
          {value.toFixed(1)} ({count})
        </span>
      )}
    </span>
  );
}
