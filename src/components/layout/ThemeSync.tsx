"use client";

import { useEffect, useLayoutEffect } from "react";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// The site opens dark. Only an explicit choice (saved by the toggle) switches it to light.
function apply() {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    /* storage unavailable: stay with the default */
  }
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
}

// Changing language rebuilds the <html> element and drops the theme attribute that the
// inline script set once on first load. This puts it back before the browser paints.
export function ThemeSync() {
  useIsoLayoutEffect(() => {
    apply();
  }, []);
  return null;
}
