"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

const targets: Record<Locale, { to: Locale; short: string; name: string }> = {
  en: { to: "tr", short: "TR", name: "Türkçe" },
  tr: { to: "en", short: "EN", name: "English" },
};

export function LangSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const { to, short, name } = targets[lang];
  // Swap only the leading locale segment, keep the rest of the path.
  const href = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${to}`);

  return (
    <Link
      href={href}
      hrefLang={to}
      lang={to}
      aria-label={name}
      className="grid h-10 min-w-10 place-items-center rounded-full border border-line-strong px-3 font-mono text-xs text-fg transition-colors hover:bg-fg hover:text-bg"
    >
      {short}
    </Link>
  );
}
