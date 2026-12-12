import { YearLabel } from "./YearLabel";

// A historical turning point: a shaded band across the line with a
// diamond marker. It reaches 30px left of the other rows to cover the line.
export function EventRow({ event, variant }) {
  const diamond =
    variant === "mary"
      ? "bg-(--mar-dot) shadow-[0_0_0_3px_var(--mar-glow)]"
      : "bg-ink";
  return (
    <li className="relative my-3 -ml-[30px] border-y border-line bg-[linear-gradient(90deg,var(--event-band),transparent)] py-[10px] pr-3 pl-[30px] hide-evt:hidden">
      <span
        aria-hidden="true"
        className={`absolute top-[14px] left-1 size-3 rotate-45 rounded-[2px] ${diamond}`}
      />
      <YearLabel year={event.year} className="top-[11px] right-full text-ink" />
      <span className="font-display text-[19px] leading-[1.2]">{event.title}</span>
      <span className="ml-2 text-[14px] font-bold text-mute">{event.year} BC</span>
      <span className="block text-[13px] leading-[1.35] text-mute hide-desc:hidden">
        {event.text}
      </span>
    </li>
  );
}
