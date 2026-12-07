"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:bg-fg hover:text-bg"
    >
      <Sun className="icon-sun" size={18} aria-hidden="true" />
      <Moon className="icon-moon" size={18} aria-hidden="true" />
    </button>
  );
}
