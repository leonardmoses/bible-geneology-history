# Handoff: Genealogy - Adam to Jesus

## Goal
Convert `reference/genealogy-reference.html` (a finished single-file prototype) into this Next.js app. The result should look and behave the same.

## Stack
- Next.js, **JavaScript (not TypeScript)**
- Tailwind for styling
- Hosted on Vercel; repo is on GitHub
- No database needed yet: all data is static

## How I want to work
- Give me a short high-level plan first, then build step by step.
- Explain what each file does and why, briefly. I want to learn the structure, not just get code.
- Check whether the app uses the App Router (`app/`) or Pages Router (`pages/`) before you start, and follow it.

## What to build

### 1. Data → `data/lineage.js`
Move every array out of the `<script>` in the reference file into plain exported JS:
- `adamToNoah`, `shemToTerah`, `abrahamToDavid`, `josephLine`, `maryLine`
- The year arrays (`Y`) and the `lerp` helper used for evenly spaced years
- Note years (`NY`)

Change the array-of-arrays format into objects so it's readable, for example:
```js
{ type: "person", name: "Jeconiah", note: "...", year: 615, king: true, omitted: false, inBoth: false, keyFigure: false, sameGenAs: null }
{ type: "note",  title: "Athaliah", text: "...", tag: "Queen · ruled about 6 years", year: 841 }
{ type: "event", title: "Greece → Rome", year: 63, text: "..." }
```
Store each person's year on the object itself; drop the separate year arrays.
Keep every name, note, tag, year and event exactly as written. Names follow the NKJV.

### 2. Components → `components/genealogy/`
- `Timeline`: renders one list with the vertical line, year labels on the left, numbered generations
- `PersonRow`, `NoteRow` (collapsible `<details>`), `EventRow` (diamond marker band)
- `ViewToggles`: the sticky bar (Names only, Show all, Descriptions, Same-generation labels, Tags, Notes, Events, Expand/Collapse notes). This is a client component and remembers settings in `localStorage`
- `EraSection`: one single-column era (Adam–Noah, Shem–Terah, Abraham–David)
- `TwoLines`: Joseph's and Mary's lines side by side, stretched to equal height, then the Jesus box

### 3. Page → the home route
Order: title, references row, section links, sticky toggles, three eras, two lines, Jesus box.

## Design rules to keep
- Fonts: Marcellus (headings) and Source Sans 3 (body), via `next/font/google`
- Light and dark mode, using the same color tokens as the reference (`--e1`, `--e2`, `--e3`, `--roy`, `--mar`, `--dot`, etc.). Put the tokens in `globals.css` and use Tailwind arbitrary values or extend the theme
- Joseph's line: royal purple, solid purple line, gold king dots with a faint ring, gold crown icon, a light transparent header
- Mary's line: soft Marian blue, white dots with a soft blue glow, a light transparent header
- Two columns stay side by side on phones, and every row still works at 360px wide
- Respect `prefers-reduced-motion`

## Done when
- The page matches the reference in light and dark mode, on desktop and on a phone
- All toggles work and are remembered after a reload
- Notes expand individually and with Expand/Collapse all
- It builds cleanly (`npm run build`) and deploys on Vercel

## Later (not now)
- Review Mary's line for gaps
- Add the women Matthew names (Tamar, Rahab, Ruth, Bathsheba), Luke's "Adam, the son of God", and the Hebrew vs Greek age differences in Genesis 5 and 11
- Add the northern kingdom (Israel) kings as a separate section
