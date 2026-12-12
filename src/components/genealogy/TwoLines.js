import { Timeline } from "./Timeline";

function CrownIcon() {
  return (
    <svg className="mr-2 inline size-6 align-[-3px]" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z" fill="var(--crown)" />
      <rect x="5" y="19" width="14" height="2" rx="1" fill="var(--crown)" />
    </svg>
  );
}

function LilyIcon() {
  return (
    <svg className="mr-2 inline size-6 align-[-3px]" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2c.6 3.9 2.1 6.6 4.2 7.8C14.1 11 12.6 13.9 12 22c-.6-8.1-2.1-11-4.2-12.2C9.9 8.6 11.4 5.9 12 2z"
        fill="currentColor"
        opacity=".9"
      />
      <circle cx="12" cy="10" r="1.6" fill="#fff" />
    </svg>
  );
}

// Column styles: Joseph's is royal purple with a gold edge,
// Mary's is soft Marian blue.
const COLUMNS = {
  joseph: {
    color: "[--c:var(--roy)]",
    header:
      "bg-[linear-gradient(90deg,rgba(106,27,154,.16),rgba(106,27,154,.03))] text-roy border-(--crown)",
    small: "text-mute",
  },
  mary: {
    color: "[--c:var(--mar)]",
    header:
      "bg-[linear-gradient(90deg,rgba(47,106,163,.10),rgba(47,106,163,.02))] text-mar border-(--mar-line)",
    small: "",
  },
};

function Column({ id, variant, icon, title, subtitle, items, start }) {
  const style = COLUMNS[variant];
  return (
    <div id={id} className={`flex flex-col ${style.color}`}>
      <h3
        className={`rounded-r-lg border-l-[3px] px-3.5 py-3 text-[clamp(20px,2.6vw,28px)] ${style.header}`}
      >
        {icon}
        {title}
        <small
          className={`mt-1 block font-sans text-[13px] leading-[1.3] font-semibold opacity-90 ${style.small}`}
        >
          {subtitle}
        </small>
      </h3>
      <Timeline items={items} start={start} variant={variant} />
    </div>
  );
}

// David's two sons: both lines side by side (they stay side by side on
// phones), then the Jesus box where they meet. The grid makes both columns
// the same height, and each timeline stretches to fill its column.
export function TwoLines({ josephLine, maryLine, start }) {
  return (
    <section
      id="two-lines"
      className="border-t border-line px-[max(5vw,16px)] py-[clamp(28px,4vw,56px)]"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="text-[clamp(26px,3.4vw,36px)]">David&apos;s two sons: two lines to Jesus</h2>
        <p className="mt-[.6em] max-w-[66ch] text-mute">
          Solomon inherited the throne; Nathan did not. Matthew follows the kings down to
          Joseph. Luke follows Nathan&apos;s line, read by many as Mary&apos;s: Luke 3:23 says
          &quot;Joseph, the son of Heli,&quot; and Heli is often taken as Mary&apos;s father.
        </p>

        <div className="mt-[22px] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[clamp(10px,3vw,40px)]">
          <Column
            id="jos"
            variant="joseph"
            icon={<CrownIcon />}
            title="Joseph's line"
            subtitle="Royal throne line · Matthew 1:6–16, with 4 omitted kings restored"
            items={josephLine}
            start={start}
          />
          <Column
            id="mar"
            variant="mary"
            icon={<LilyIcon />}
            title="Mary's line"
            subtitle="The other line · Luke 3:23–31"
            items={maryLine}
            start={start}
          />
        </div>

        <div className="mx-auto mt-[26px] max-w-[520px] rounded-[10px] bg-[linear-gradient(90deg,rgba(106,27,154,.08),rgba(47,106,163,.08))] p-5 text-center">
          <h3 className="bg-[linear-gradient(90deg,var(--roy),var(--mar))] bg-clip-text text-[34px] text-transparent">
            Jesus
          </h3>
          <p className="mt-[.4em] text-[14px] text-mute">
            Born about 6–4 BC. Legal heir to David&apos;s throne through Joseph, and a blood
            descendant of David through Mary.
          </p>
        </div>
      </div>
    </section>
  );
}
