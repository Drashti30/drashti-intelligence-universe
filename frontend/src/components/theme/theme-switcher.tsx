"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-script";

/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Adaptive Theme Controller
   ========================================================= */

type ThemePreference = "light" | "dark" | "system";

const THEME_EVENT = "dm-theme-change";

const SYSTEM_QUERY = "(prefers-color-scheme: dark)";

let fallbackPreference: ThemePreference = "system";

function getPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);

    if (
      saved === "light" ||
      saved === "dark" ||
      saved === "system"
    ) {
      return saved;
    }
  } catch {
    return fallbackPreference;
  }

  return "system";
}

function getServerPreference(): ThemePreference {
  return "system";
}

function applyTheme(preference: ThemePreference) {
  const prefersDark =
    window.matchMedia(SYSTEM_QUERY).matches;

  const resolvedTheme =
    preference === "system"
      ? prefersDark
        ? "dark"
        : "light"
      : preference;

  document.documentElement.dataset.theme = resolvedTheme;
}

function setPreference(preference: ThemePreference) {
  fallbackPreference = preference;

  try {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      preference
    );
  } catch {
    // Continue without persistent storage.
  }

  applyTheme(preference);

  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(SYSTEM_QUERY);

  const synchronize = () => {
    applyTheme(getPreference());
    onChange();
  };

  window.addEventListener(THEME_EVENT, synchronize);
  window.addEventListener("storage", synchronize);

  mediaQuery.addEventListener("change", synchronize);

  synchronize();

  return () => {
    window.removeEventListener(THEME_EVENT, synchronize);
    window.removeEventListener("storage", synchronize);

    mediaQuery.removeEventListener(
      "change",
      synchronize
    );
  };
}

const options = [
  {
    value: "light",
    label: "Light",
  },
  {
    value: "dark",
    label: "Dark",
  },
  {
    value: "system",
    label: "System",
  },
] as const;

export default function ThemeSwitcher() {
  const preference = useSyncExternalStore(
    subscribe,
    getPreference,
    getServerPreference
  );

  return (
    <div
      className="dm-theme-switcher"
      role="group"
      aria-label="Appearance preference"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="dm-theme-option"
          aria-pressed={preference === option.value}
          onClick={() => setPreference(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}