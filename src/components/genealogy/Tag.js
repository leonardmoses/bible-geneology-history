// Small rounded label after a name ("King", "In both lines", ...).
// Hidden when the Tags toggle is off.
const COLORS = {
  king: "bg-goldb text-gold",
  both: "bg-e3b text-e3",
  omitted: "bg-royb text-roy",
  quiet: "bg-(--tag-quiet) text-mute",
};

export function Tag({ kind, children }) {
  return (
    <span
      className={`ml-1.5 inline-block rounded-[20px] px-2 align-[2px] text-[12px] font-bold hide-tags:hidden ${COLORS[kind]}`}
    >
      {children}
    </span>
  );
}
