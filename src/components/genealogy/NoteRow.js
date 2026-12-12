import { Tag } from "./Tag";
import { YearLabel } from "./YearLabel";

// A collapsible side note. Uses the browser's own <details>/<summary>,
// so it opens and closes with no JavaScript. data-note lets the
// "Expand notes" button find every note on the page.
export function NoteRow({ note }) {
  return (
    <li className="relative my-[6px] -ml-1 rounded-r-lg border-l-[3px] border-dotted border-mute bg-soft hide-notes:hidden">
      <YearLabel year={note.year} className="top-[10px] right-[calc(100%+30px)] text-mute" />
      <details data-note className="group">
        <summary className="flex min-h-10 cursor-pointer list-none flex-wrap items-center gap-1 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="mr-1 text-[13px] transition-transform duration-150 group-open:rotate-90"
          >
            ▸
          </span>
          <b className="text-[15px] italic">{note.title}</b>
          {note.tag && <Tag kind="quiet">{note.tag}</Tag>}
        </summary>
        <p className="pr-3 pb-[10px] pl-7 text-[13px] leading-[1.45] text-mute">{note.text}</p>
      </details>
    </li>
  );
}
