// Shared by ViewToggles (client) and the root layout (server), so both
// agree on where settings are saved and which parts can be hidden.

export const STORAGE_KEY = "lineage-view";

// Each toggle: its key in saved settings, the label on the bar,
// and whether it is on for a first-time visitor.
export const TOGGLES = [
  { key: "desc", label: "Descriptions", on: true },
  { key: "sync", label: "Same-generation labels", on: true },
  { key: "tags", label: "Tags", on: true },
  { key: "notes", label: "Notes", on: true },
  { key: "evt", label: "Events", on: true },
];

const DEFAULTS = Object.fromEntries(TOGGLES.map((t) => [t.key, t.on]));

// Settings are saved as { desc: false, evt: true, ... }.
// A toggle that was never changed uses its default.
export function isOn(settings, key) {
  return settings[key] ?? DEFAULTS[key];
}

// Returns the value for <html data-hide>, e.g. "evt" or "desc tags".
export function hiddenParts(settings) {
  return TOGGLES.filter((t) => !isOn(settings, t.key))
    .map((t) => t.key)
    .join(" ");
}

// Runs in the browser before the page is drawn, so saved settings apply
// without a flash of hidden content. Kept tiny and self-contained.
export const restoreScript = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)})||"{}"),d=${JSON.stringify(DEFAULTS)};document.documentElement.dataset.hide=Object.keys(d).filter(function(k){return !(k in s?s[k]:d[k])}).join(" ")}catch(e){}`;
