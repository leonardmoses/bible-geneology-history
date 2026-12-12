# Genealogy - Adam to Jesus

Every generation from Adam to Jesus on one timeline, splitting at David into
Joseph's royal line and Mary's line.

Next.js (App Router) + JavaScript + Tailwind CSS v4. Supabase is set up for
later; the page itself uses only static data.

## Setup

```bash
npm install
cp .env.example .env.local   # only needed once Supabase is used
npm run dev                  # http://localhost:3000
```

## Structure

- `src/app/page.js`: the page: header, references, section links, toggles, eras, two lines
- `src/app/layout.js`: fonts (Marcellus, Source Sans 3), metadata, restores saved view settings
- `src/app/globals.css`: color tokens (light and dark), Tailwind theme, toggle variants
- `src/data/lineage.js`: all people, notes and events, with their years
- `src/components/genealogy/`
  - `Timeline.js`: one list on a vertical line, numbering the generations
  - `PersonRow.js`, `NoteRow.js`, `EventRow.js`: the three row types
  - `Tag.js`, `YearLabel.js`: small pieces the rows share
  - `EraSection.js`: a single-column era
  - `TwoLines.js`: Joseph's and Mary's lines side by side, then the Jesus box
  - `ViewToggles.js`: the sticky settings bar, saved in localStorage
  - `viewSettings.js`: the toggle list, shared by the bar and the layout
- `src/components/InlineScript.js`: runs a script before React loads (avoids a flash)
- `src/lib/supabase/`: Supabase clients for later

## How the toggles work

`ViewToggles` saves settings to localStorage and writes the parts to hide on
`<html data-hide="desc tags ...">`. Components opt in with Tailwind variants
defined in `globals.css`, e.g. `hide-desc:hidden`. On page load, a small
inline script applies the saved settings before anything is drawn.
