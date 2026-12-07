import type { Heading } from "@/lib/markdown";

function List({ headings }: { headings: Heading[] }) {
  return (
    <ol className="space-y-2 border-l border-line text-sm">
      {headings.map((h) => (
        <li key={h.id} className={h.depth === 3 ? "pl-8" : "pl-4"}>
          <a href={`#${h.id}`} className="text-muted underline-offset-4 hover:text-fg hover:underline">
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

// Phones: a collapsed list above the article. Wide screens: a list beside it.
export function TableOfContents({ headings, title }: { headings: Heading[]; title: string }) {
  if (headings.length < 3) return null;
  return (
    <>
      <details className="rounded-md border border-line px-4 py-3 text-sm lg:hidden">
        <summary className="cursor-pointer font-medium">{title}</summary>
        <div className="mt-3">
          <List headings={headings} />
        </div>
      </details>
      <nav aria-label={title} className="hidden text-sm lg:block">
        <p className="mb-3 font-medium">{title}</p>
        <List headings={headings} />
      </nav>
    </>
  );
}
