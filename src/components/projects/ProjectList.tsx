"use client";

import Link from "next/link";
import { useState } from "react";

export type ProjectView = {
  id: string;
  category: "mobile" | "web" | "ml";
  kind: string;
  name: string;
  summary: string;
  tags: string[];
  href: string;
};
type Filters = { label: string; all: string; mobile: string; web: string; ml: string };

export function ProjectList({ projects, filters, detailsLabel }: { projects: ProjectView[]; filters: Filters; detailsLabel: string }) {
  const [active, setActive] = useState<"all" | "mobile" | "web" | "ml">("all");
  const options = (["all", "mobile", "web", "ml"] as const).map((key) => ({ key, label: filters[key] }));
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label={filters.label} className="mb-10 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={active === o.key}
            onClick={() => setActive(o.key)}
            className="rounded-full border border-line-strong px-4 py-1.5 text-sm transition-colors hover:bg-fg hover:text-bg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {o.label}
          </button>
        ))}
      </div>

      <ul className="border-t border-line">
        {shown.map((p) => (
          // The whole row is clickable: the title link stretches over it.
          <li key={p.id} className="group relative grid grid-cols-1 gap-5 border-b border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] md:gap-12">
            <div>
              <h2 className="font-display text-3xl leading-tight">
                <Link
                  href={p.href}
                  className="underline decoration-transparent underline-offset-8 transition-colors after:absolute after:inset-0 group-hover:decoration-line-strong"
                >
                  {p.name}
                </Link>
              </h2>
              <p className="mt-2 font-mono text-xs text-muted">{p.kind}</p>
            </div>
            <div>
              <p className="max-w-[62ch]">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p aria-hidden="true" className="mt-4 text-sm text-muted transition-colors group-hover:text-fg">
                {detailsLabel} →
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
