// The year printed to the left of the timeline line.
// "className" positions it; each row type sits it slightly differently.
export function YearLabel({ year, className = "" }) {
  if (!year) return null;
  return (
    <span
      className={`absolute text-[13px] font-semibold tabular-nums whitespace-nowrap ${className}`}
    >
      {year}
    </span>
  );
}
