import Link from "next/link";
import { tagSlug, type NoteItem } from "@/lib/blog";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/metadata";

export function PostList({ items, t, lang }: { items: NoteItem[]; t: Dictionary; lang: Locale }) {
  return (
    <ul className="border-t border-line">
      {items.map(({ post: p, fallback }) => (
        <li key={p.slug} className="border-b border-line py-8">
          <article lang={fallback ? p.lang : undefined} className="grid grid-cols-1 gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
            <p className="font-mono text-xs text-muted md:pt-2">
              <time dateTime={p.date}>{formatDate(p.date, p.lang)}</time>
              {p.updated && (
                <span className="block md:mt-1">
                  {t.notes.updated} <time dateTime={p.updated}>{formatDate(p.updated, p.lang)}</time>
                </span>
              )}
              <span className="block md:mt-1">
                {p.readingMinutes} {t.notes.minRead}
              </span>
            </p>
            <div>
              <h2 className="font-display text-3xl leading-tight">
                <Link href={`/${lang}/writing/${p.slug}/`} className="hover:underline hover:decoration-line-strong hover:underline-offset-4">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[60ch] text-muted">{p.description}</p>
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                {p.draft && <span className="rounded-sm border border-line-strong px-1.5 text-fg">{t.notes.draftLabel}</span>}
                {p.series && <span className="text-fg">{p.series} · {t.notes.part} {p.part}</span>}
                {p.category !== p.series && <span>{p.category}</span>}
                {p.tags.map((tag) => (
                  <Link key={tag} href={`/${lang}/writing/tag/${tagSlug(tag)}/`} className="underline-offset-4 hover:text-fg hover:underline">
                    #{tag}
                  </Link>
                ))}
                {fallback && <span>{`${t.notes.writtenIn}: ${t.notes.languageNames[p.lang]}`}</span>}
              </p>
              {p.sample && <p className="mt-3 text-sm">{t.notes.sample}</p>}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
