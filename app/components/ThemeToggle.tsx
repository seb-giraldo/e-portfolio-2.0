"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import {
  applyTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "../_lib/theme";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

export function ThemeToggle() {
  // null on the server and during hydration, so server and client markup match.
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    getTheme,
    () => null,
  );

  // In development, Strict Mode's remount resets <html> attributes, clearing the
  // one the inline script set. Re-apply it before paint. A no-op in production.
  useLayoutEffect(() => {
    applyTheme(resolveTheme());
  }, []);

  function toggle() {
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === null
          ? "Toggle color theme"
          : theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      className="inline-flex items-center justify-center gap-gutter-xs rounded-full border border-nav-border bg-raised px-gutter-md py-gutter-xs text-ink transition-colors duration-150 ease-out hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-nav-text"
    >
      {/* Both variants are rendered and CSS picks one, so the label is right on first paint. */}
      <span className="hidden items-center gap-gutter-xs dark:inline-flex">
        <MdOutlineLightMode size={16} aria-hidden className="shrink-0" />
        <span className="font-label text-label-sm">Light</span>
      </span>
      <span className="inline-flex items-center gap-gutter-xs dark:hidden">
        <MdOutlineDarkMode size={16} aria-hidden className="shrink-0" />
        <span className="font-label text-label-sm">Dark</span>
      </span>
    </button>
  );
}
