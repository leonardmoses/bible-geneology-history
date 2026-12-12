import { EraSection } from "@/components/genealogy/EraSection";
import { TwoLines } from "@/components/genealogy/TwoLines";
import { ViewToggles } from "@/components/genealogy/ViewToggles";
import {
  abrahamToDavid,
  adamToNoah,
  josephLine,
  maryLine,
  shemToTerah,
} from "@/data/lineage";

const REFERENCES = [
  "Genesis 5",
  "Genesis 10:8–25",
  "Genesis 11:1–26",
  "Genesis 46:12",
  "Exodus 6:16–23",
  "Exodus 12:40",
  "Numbers 1:7",
  "Ruth 4:13–22",
  "1 Samuel 16–17",
  "1 Kings 6:1",
  "2 Kings 8–25",
  "1 Chronicles 3",
  "2 Chronicles 21–24",
  "Jeremiah 22:30",
  "Haggai 2:23",
  "Matthew 1:1–17",
  "Luke 3:23–38",
];

const SECTIONS = [
  { href: "#adam-noah", label: "Adam to Noah" },
  { href: "#shem-terah", label: "Shem to Terah" },
  { href: "#abraham-david", label: "Abraham to David" },
  { href: "#two-lines", label: "Two lines to Jesus" },
];

// Generations are numbered straight through the page (Adam is 1), so each
// section starts counting after the people in the sections before it.
const countPeople = (items) => items.filter((item) => item.type === "person").length;
const shemStart = countPeople(adamToNoah);
const abrahamStart = shemStart + countPeople(shemToTerah);
const linesStart = abrahamStart + countPeople(abrahamToDavid);

export default function Home() {
  return (
    <>
      <header className="px-[max(5vw,16px)] py-[clamp(28px,4vw,56px)]">
        <div className="mx-auto max-w-[1240px]">
          <h1 className="text-[clamp(34px,5vw,52px)]">Genealogy - Adam to Jesus</h1>

          <p className="mt-4 mb-1.5 text-[14px] font-bold text-mute">Biblical texts</p>
          <ul className="flex flex-wrap gap-1.5">
            {REFERENCES.map((ref) => (
              <li key={ref} className="rounded-md bg-soft px-2.5 py-[3px] text-[14px]">
                {ref}
              </li>
            ))}
          </ul>

          <nav aria-label="Sections" className="mt-[22px] flex gap-2 overflow-x-auto">
            {SECTIONS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="flex-none rounded-[22px] border border-line px-3.5 py-2.5 text-[15px] font-semibold text-ink hover:border-ink focus-visible:border-ink"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <ViewToggles />

      <main>
        <EraSection
          id="adam-noah"
          color="e1"
          title="Adam to Noah: the first 10 patriarchs"
          sources="Genesis 5 · Before the Flood · Luke 3:36–38"
          items={adamToNoah}
          start={0}
          next="Continues with Noah's son Shem"
        />
        <EraSection
          id="shem-terah"
          color="e2"
          title="Shem to Terah"
          sources="Genesis 11:10–26 · After the Flood · Luke 3:34–36"
          items={shemToTerah}
          start={shemStart}
          next="Continues with Terah's son Abraham"
        />
        <EraSection
          id="abraham-david"
          color="e3"
          title="Abraham to David"
          sources="Matthew 1:2–6 · Luke 3:31–34 · Ruth 4:18–22"
          items={abrahamToDavid}
          start={abrahamStart}
          next="The line splits through two of David's sons with Bathsheba"
        />
        <TwoLines josephLine={josephLine} maryLine={maryLine} start={linesStart} />
      </main>
    </>
  );
}
