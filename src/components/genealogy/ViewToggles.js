"use client";

import { useState, useSyncExternalStore } from "react";
import { STORAGE_KEY, TOGGLES, hiddenParts, isOn } from "./viewSettings";

// ---- A tiny settings store, saved in localStorage ----
// useSyncExternalStore (below) reads it and re-renders when it changes.

let settings = null; // { desc: false, ... } once loaded
const listeners = new Set();
const SERVER_SETTINGS = {}; // the server can't see localStorage: defaults

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function getSettings() {
  if (settings === null) settings = readSaved();
  return settings;
}

// Show or hide parts of the page by writing <html data-hide="...">.
// The Tailwind variants in globals.css (hide-desc: ...) react to it.
// On first load, restoreScript in the layout has already done this.
function applyToPage(next) {
  document.documentElement.dataset.hide = hiddenParts(next);
}

function saveSettings(next) {
  settings = next;
  applyToPage(next);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private mode): settings still work until reload
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  // Keep other open tabs in step
  const onStorage = (e) => {
    if (e.key === STORAGE_KEY) {
      settings = readSaved();
      applyToPage(settings);
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function setAll(on) {
  return Object.fromEntries(TOGGLES.map((t) => [t.key, on]));
}

function openAllNotes(open) {
  for (const details of document.querySelectorAll("details[data-note]")) {
    details.open = open;
  }
}

const button =
  "min-h-10 cursor-pointer rounded-[20px] border border-line bg-bg px-3.5 text-[14px] font-semibold text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Switch-styled checkbox: a pill with a white knob that slides right when on.
const toggle =
  "relative m-0 h-[22px] w-[38px] cursor-pointer appearance-none rounded-[11px] bg-line transition-colors duration-150 after:absolute after:top-[3px] after:left-[3px] after:size-4 after:rounded-full after:bg-white after:transition-[left] after:duration-150 after:content-[''] checked:bg-roy checked:after:left-[19px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// The sticky bar of view settings at the top of the page.
// On phones (under 640px, Tailwind's "sm") the controls fold behind a
// "View options" button so the bar stays one line tall. From "sm" up the
// button is hidden and the controls always show.
export function ViewToggles() {
  const current = useSyncExternalStore(subscribe, getSettings, () => SERVER_SETTINGS);
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-5 border-b border-line bg-bg px-[max(5vw,16px)] py-2">
      <div className="mx-auto max-w-[1240px]">
        <button
          type="button"
          className={`${button} inline-flex items-center gap-2 sm:hidden`}
          aria-expanded={open}
          aria-controls="view-options"
          onClick={() => setOpen(!open)}
        >
          View options
          <span
            aria-hidden="true"
            className={`text-[12px] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>

        <div
          id="view-options"
          className={`${open ? "flex" : "hidden"} flex-wrap items-center gap-x-3.5 gap-y-1.5 pt-2 sm:flex sm:pt-0`}
        >
          <span className="flex gap-1.5">
            <button type="button" className={button} onClick={() => saveSettings(setAll(false))}>
              Names only
            </button>
            <button type="button" className={button} onClick={() => saveSettings(setAll(true))}>
              Show all
            </button>
          </span>

          {TOGGLES.map((t) => (
            <label
              key={t.key}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-semibold"
            >
              <input
                type="checkbox"
                className={toggle}
                checked={isOn(current, t.key)}
                onChange={(e) => saveSettings({ ...current, [t.key]: e.target.checked })}
              />
              {t.label}
            </label>
          ))}

          <span className="flex gap-1.5">
            <button
              type="button"
              className={button}
              onClick={() => {
                saveSettings({ ...current, notes: true });
                openAllNotes(true);
              }}
            >
              Expand notes
            </button>
            <button type="button" className={button} onClick={() => openAllNotes(false)}>
              Collapse notes
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
