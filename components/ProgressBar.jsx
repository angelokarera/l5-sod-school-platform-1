// ProgressBar is a reusable component that shows a percentage from 0 to 100.
// We build 10 small blocks with Tailwind classes instead of using inline styles.
// Props:
//   value     - a number from 0 to 100
//   label     - text shown above the bar
//   showValue - whether to show the percentage text

export default function ProgressBar({
  value = 0,
  label = "Learning progress",
  showValue = true,
}) {
  // Make sure the value is always a valid number between 0 and 100.
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));
  const filledBlocks = Math.round(safeValue / 10);

  // Each block has its own stable string key.
  const segments = Array.from({ length: 10 }, (_, index) => `segment-${index + 1}`);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2 text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        {showValue && (
          <span className="font-semibold text-indigo-700">{safeValue}%</span>
        )}
      </div>

      <div
        className="flex gap-1"
        role="progressbar"
        aria-label={label}
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {segments.map((segment, index) => (
          <span
            key={segment}
            className={`h-2.5 flex-1 rounded-full ${
              index < filledBlocks ? "bg-indigo-600" : "bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
