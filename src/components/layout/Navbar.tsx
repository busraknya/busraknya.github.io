"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_BITS } from "@/data/bits";
import type { Locale } from "@/lib/i18n";
import { LangSwitcher } from "./LangSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export type NavItem = { slug: string; label: string };
type Labels = { main: string; open: string; close: string; home: string; theme: string };

// The underline is a short message in binary (see src/data/bits.ts), laid in a gentle wave.
function BitLine({ message }: { message: string }) {
  const digits = Array.from(new TextEncoder().encode(message))
    .map((b) => b.toString(2).padStart(8, "0"))
    .join("")
    .split("");
  return (
    <span
      aria-hidden="true"
      className="nav-bits pointer-events-none absolute -bottom-3 -left-1.5 -right-1.5 flex justify-between font-mono text-[4.5px] leading-none"
    >
      {digits.map((d, i) => (
        <span key={i} style={{ transform: `translateY(${(Math.sin(i * 0.8) * 1.2).toFixed(2)}px)` }}>
          {d}
        </span>
      ))}
    </span>
  );
}

export function Navbar({ lang, items, labels }: { lang: Locale; items: NavItem[]; labels: Labels }) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (slug: string) => pathname === `/${lang}/${slug}` || pathname.startsWith(`/${lang}/${slug}/`);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href={`/${lang}/`} aria-label={labels.home} className="font-display text-3xl leading-none text-fg">
          BK;
        </Link>

        <nav aria-label={labels.main} className="hidden md:block">
          <ul className="flex items-center gap-9">
            {items.map((item) => {
              const active = isActive(item.slug);
              return (
                <li key={item.slug}>
                  <Link
                    href={`/${lang}/${item.slug}/`}
                    aria-current={active ? "page" : undefined}
                    data-active={active}
                    className="nav-link relative py-1 text-[0.95rem] text-muted transition-colors hover:text-fg data-[active=true]:text-fg"
                  >
                    {item.label}
                    <BitLine message={NAV_BITS[item.slug] ?? item.label} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher lang={lang} />
          <ThemeToggle label={labels.theme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? labels.close : labels.open}
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:bg-fg hover:text-bg md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={labels.main} className="border-t border-line md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {items.map((item) => {
              const active = isActive(item.slug);
              return (
                <li key={item.slug} className="border-b border-line last:border-b-0">
                  <Link
                    href={`/${lang}/${item.slug}/`}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 font-display text-3xl ${active ? "text-fg" : "text-muted"}`}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="font-display text-fg">;</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
