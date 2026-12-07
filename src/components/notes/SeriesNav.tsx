import Link from "next/link";
import type { NoteItem } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";

// The parts of a series in order, with the current one marked. Sits above the table of contents.
export function SeriesNav({
  name,
  parts,
  current,
  lang,
  labels,
}: {
  name: string;
  parts: NoteItem[];
  current: string;
  lang: Locale;
  labels: { series: string; partOf: string };
}) {
  const index = parts.findIndex((p) => p.post.slug === current);
  return (
    <nav aria-label={`${labels.series}: ${name}`} className="mb-10 border-l-2 border-fg pl-4">
      <p className="font-mono text-xs text-muted">{labels.series}</p>
      <p className="mt-1 font-display text-2xl leading-tight">{name}</p>
      <p className="mt-1 font-mono text-xs text-muted">
        {labels.partOf.replace("{n}", String(index + 1)).replace("{total}", String(parts.length))}
      </p>
      <ol className="mt-4 space-y-2 text-sm">
        {parts.map(({ post, fallback }) => {
          const here = post.slug === current;
          return (
            <li key={post.slug} className="grid grid-cols-[1.5rem_minmax(0,1fr)]">
              <span className="font-mono text-xs text-muted pt-0.5">{post.part}</span>
              {here ? (
                <span aria-current="page" lang={fallback ? post.lang : undefined} className="font-medium">
                  {post.title}
                </span>
              ) : (
                <Link
                  href={`/${lang}/writing/${post.slug}/`}
                  lang={fallback ? post.lang : undefined}
                  className="text-muted underline-offset-4 hover:text-fg hover:underline"
                >
                  {post.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
