import { Tag } from "./Tag";
import { YearLabel } from "./YearLabel";

// The dot on the timeline line. Its look depends on the person and on
// which list it is in ("era", "joseph" or "mary").
function markerClass(person, variant) {
  if (variant === "mary") {
    // Mary's line: white dots with a soft blue glow
    return "bg-(--mar-dot) border-mar shadow-[0_0_0_3px_var(--mar-glow)]";
  }
  const fill = person.keyFigure ? "bg-(--c)" : person.king ? "bg-dot" : "bg-bg";
  const edge = person.king
    ? "border-dot shadow-[0_0_0_2px_var(--king-ring)]" // gold dot, faint ring
    : "border-(--c)";
  return `${fill} ${edge}`;
}

// One generation: year, number, name, tags, description, same-generation label.
// "compact" shrinks names on phones in the two side-by-side columns.
export function PersonRow({ person, number, variant, compact }) {
  return (
    <li className="relative py-[5px] pl-[10px]">
      <span
        aria-hidden="true"
        className={`absolute top-[13px] -left-[25px] size-3 rounded-full border-2 ${markerClass(person, variant)} ${
          person.omitted ? "outline-2 outline-offset-2 outline-roy outline-dashed" : ""
        }`}
      />
      <YearLabel year={person.year} className="top-[6px] right-[calc(100%+30px)] text-mute" />
      <span className="mr-1.5 text-[12px] text-mute tabular-nums">{number}</span>
      <b
        className={`text-[17px] ${compact ? "max-[600px]:text-[15px]" : ""} ${person.omitted ? "italic" : ""}`}
      >
        {person.name}
      </b>
      {person.king && <Tag kind="king">King</Tag>}
      {person.omitted && <Tag kind="omitted">Not in Matthew · direct bloodline</Tag>}
      {person.inBoth && <Tag kind="both">In both lines</Tag>}
      {person.note && (
        <span className="block text-[13px] leading-[1.35] text-mute hide-desc:hidden">
          {person.note}
        </span>
      )}
      {person.sameGenAs && (
        <span className="mt-1 inline-block rounded-md bg-e2b px-[9px] py-[2px] text-[13px] leading-[1.35] text-e2 hide-sync:hidden">
          Same generation as <b>{person.sameGenAs}</b>
        </span>
      )}
    </li>
  );
}
