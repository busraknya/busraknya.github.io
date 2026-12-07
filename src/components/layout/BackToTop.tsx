"use client";

import { useEffect, useState } from "react";
import { BACK_TO_TOP_BITS } from "@/data/bits";

// A triangle pointing up, drawn with the bits of two characters ("up"): 1 + 3 + 5 + 7 = 16 cells.
// A triangle reads as "up" at a glance, even at this size.
const MASK = ["   X   ", "  XXX  ", " XXXXX ", "XXXXXXX"];
const BITS = Array.from(new TextEncoder().encode(BACK_TO_TOP_BITS))
  .map((b) => b.toString(2).padStart(8, "0"))
  .join("");
let cell = 0;
const TRIANGLE = MASK.map((row) => row.replace(/X/g, () => BITS[cell++ % BITS.length]));

export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
      }
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-20 grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-line-strong bg-bg text-fg transition-[opacity,transform,background-color,color] duration-300 hover:bg-fg hover:text-bg sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <span aria-hidden="true" className="block whitespace-pre font-mono text-[6.5px] font-bold leading-[7px] sm:text-[8px] sm:leading-[8.5px]">
        {TRIANGLE.join("\n")}
      </span>
    </button>
  );
}
