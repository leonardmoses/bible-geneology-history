import { EventRow } from "./EventRow";
import { NoteRow } from "./NoteRow";
import { PersonRow } from "./PersonRow";

// One list of rows on a vertical line. The line color comes from the CSS
// variable --c, set by the section around it.
//   start:   numbering continues from the previous section (Adam is 1)
//   variant: "era" (single column), "joseph" or "mary" (the two columns)
export function Timeline({ items, start = 0, variant = "era" }) {
  const inColumn = variant !== "era";
  const layout = inColumn
    ? // Columns stretch to equal height and spread rows evenly
      "ml-[54px] max-[600px]:ml-[44px] flex flex-1 flex-col justify-between border-l-[3px]"
    : "ml-[70px] max-[600px]:ml-[56px] border-l-2";
  const lineColor = variant === "mary" ? "border-(--mar-line)" : "border-(--c)";

  // Build the rows, numbering only the people (notes and events get no number)
  const rows = [];
  let number = start;
  items.forEach((item, i) => {
    if (item.type === "note") {
      rows.push(<NoteRow key={i} note={item} />);
    } else if (item.type === "event") {
      rows.push(<EventRow key={i} event={item} variant={variant} />);
    } else {
      number += 1;
      rows.push(
        <PersonRow key={i} person={item} number={number} variant={variant} compact={inColumn} />,
      );
    }
  });

  return (
    <ol className={`mt-[18px] list-none pl-[18px] ${layout} ${lineColor}`}>
      {rows}
    </ol>
  );
}
