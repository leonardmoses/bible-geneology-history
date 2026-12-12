import { Timeline } from "./Timeline";

// Tailwind only generates classes it can see written out in full,
// so each era's color is listed here instead of built from a string.
const ERA_COLORS = {
  e1: "[--c:var(--e1)]",
  e2: "[--c:var(--e2)]",
  e3: "[--c:var(--e3)]",
};

// One single-column era: heading, Bible references, the timeline,
// and a "Continues with ..." line pointing to the next section.
export function EraSection({ id, color, title, sources, items, start, next }) {
  return (
    <section
      id={id}
      className={`border-t border-line px-[max(5vw,16px)] py-[clamp(28px,4vw,56px)] ${ERA_COLORS[color]}`}
    >
      <div className="mx-auto max-w-[640px]">
        <h2 className="text-[clamp(26px,3.4vw,36px)] text-(--c)">{title}</h2>
        <p className="mt-[.4em] text-[14px] text-mute">{sources}</p>
        <Timeline items={items} start={start} />
        <p className="mt-[14px] ml-[3px] text-[14px] text-mute">
          <span className="font-bold text-(--c)">↓ </span>
          {next}
        </p>
      </div>
    </section>
  );
}
