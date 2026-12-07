import type { Metadata } from "next";
import { PostList } from "@/components/notes/PostList";
import { PageHeading } from "@/components/ui/PageHeading";
import Link from "next/link";
import { getAllSeries, getNotes, getTags } from "@/lib/blog";
import { getDictionary, type Locale } from "@/lib/i18n";
import { formatDate, pageMetadata } from "@/lib/metadata";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return pageMetadata({ lang, path: "writing/", title: `${t.notes.title} — ${t.meta.siteName}`, description: t.notes.description });
}

export default async function Writing({ params }: { params: Params }) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const items = getNotes(lang);
  const tags = getTags(lang);
  const allSeries = getAllSeries(lang);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeading title={t.notes.title} intro={t.notes.description} />
      {tags.length > 0 && (
        <nav aria-label={t.notes.filterByTag} className="mb-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
            {tags.map((x) => (
              <li key={x.slug}>
                <Link href={`/${lang}/writing/tag/${x.slug}/`} className="underline-offset-4 hover:text-fg hover:underline">
                  #{x.tag} <span aria-hidden="true">({x.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {allSeries.length > 0 && (
        <section aria-labelledby="series" className="mb-14">
          <h2 id="series" className="mb-4 font-mono text-xs text-muted">{t.notes.seriesHeading}</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {allSeries.map(({ name, parts }) => {
              const latest = [...parts].sort((a, b) => (a.post.date < b.post.date ? 1 : -1))[0].post;
              return (
                <li key={name} className="border-l-2 border-fg pl-4">
                  <Link href={`/${lang}/writing/${parts[0].post.slug}/`} className="group block">
                    <span className="font-display text-2xl leading-tight group-hover:underline group-hover:underline-offset-4">{name}</span>
                    <span className="mt-1 block font-mono text-xs text-muted">
                      {parts.length === 1 ? t.notes.onePart : t.notes.parts.replace("{n}", String(parts.length))} ·{" "}
                      <time dateTime={latest.updated ?? latest.date}>{formatDate(latest.updated ?? latest.date, lang)}</time>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {items.length ? <PostList items={items} t={t} lang={lang} /> : <p className="text-muted">{t.notes.empty}</p>}
    </div>
  );
}
