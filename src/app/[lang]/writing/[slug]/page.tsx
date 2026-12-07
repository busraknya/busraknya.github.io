import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostList } from "@/components/notes/PostList";
import { SeriesNav } from "@/components/notes/SeriesNav";
import { TableOfContents } from "@/components/notes/TableOfContents";
import { getAdjacent, getNote, getRelated, getSeries, getSlugs, tagSlug } from "@/lib/blog";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate, pageMetadata } from "@/lib/metadata";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

// Every piece gets a page in both languages, so the language switcher never leads to a 404.
export function generateStaticParams() {
  // Static export needs at least one path. With no published writing yet, a
  // placeholder path is built; the page calls notFound(), so it is a 404 page.
  const slugs = getSlugs();
  return locales.flatMap((lang) => (slugs.length ? slugs : ["_"]).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const note = getNote(lang as Locale, slug);
  if (!note) return {};
  const t = getDictionary(lang as Locale);
  return pageMetadata({
    // The canonical address is always the language the piece was written in.
    lang: note.post.lang,
    path: `writing/${slug}/`,
    title: `${note.post.title} — ${t.meta.siteName}`,
    description: note.post.description,
    translated: note.languages.length === locales.length,
    type: "article",
    publishedTime: note.post.date,
    image: note.post.image,
  });
}

export default async function Piece({ params }: { params: Params }) {
  const { lang: rawLang, slug } = await params;
  const lang = rawLang as Locale;
  const note = getNote(lang, slug);
  if (!note) notFound();
  const { post, fallback } = note;
  const t = getDictionary(lang);
  const { html, headings } = await renderMarkdown(post.content);
  const { newer, older } = getAdjacent(lang, slug);
  const series = post.series ? getSeries(lang, post.series) : [];
  // Parts of the same series are already listed beside the text, so they are not repeated below it.
  const related = getRelated(lang, slug).filter((n) => !post.series || n.post.series !== post.series);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-8 text-sm">
        <Link href={`/${lang}/writing/`} className="text-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
          {t.notes.allNotes}
        </Link>
      </p>

      <header lang={fallback ? post.lang : undefined} className="mb-14 max-w-3xl border-b border-line pb-10">
        <p className="mb-4 font-mono text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time>
          {post.updated && (
            <>
              {" "}· {t.notes.updated} <time dateTime={post.updated}>{formatDate(post.updated, post.lang)}</time>
            </>
          )}{" "}
          · {post.readingMinutes} {t.notes.minRead} · {post.category}
        </p>
        <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-tight">{post.title}</h1>
        <p className="mt-5 text-lg text-muted">{post.description}</p>
        {fallback && (
          <p lang={lang} className="mt-5 border-l-2 border-fg pl-4 text-sm">
            {t.notes.onlyIn.replace("{lang}", t.notes.languageNames[post.lang])}
          </p>
        )}
        {post.sample && <p lang={lang} className="mt-5 border-l-2 border-fg pl-4 text-sm">{t.notes.sample}</p>}
        {post.draft && <p lang={lang} className="mt-5 border-l-2 border-dashed border-fg pl-4 text-sm">{t.notes.draft}</p>}
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <article lang={fallback ? post.lang : undefined} className="min-w-0">
          {post.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.image} alt={post.imageAlt ?? ""} className="mb-10 w-full max-w-3xl rounded-md border border-line" />
          )}
          <div className="notes-prose" dangerouslySetInnerHTML={{ __html: html }} />
          {post.tags.length > 0 && (
            <p className="mt-12 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/${lang}/writing/tag/${tagSlug(tag)}/`} className="underline-offset-4 hover:text-fg hover:underline">
                  #{tag}
                </Link>
              ))}
            </p>
          )}
        </article>
        <aside className="order-first min-w-0 lg:sticky lg:top-24 lg:order-none lg:self-start">
          {post.series && series.length > 0 && (
            <SeriesNav name={post.series} parts={series} current={slug} lang={lang} labels={{ series: t.notes.series, partOf: t.notes.partOf }} />
          )}
          <TableOfContents headings={headings} title={t.notes.onThisPage} />
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-24">
          <h2 id="related" className="mb-6 font-display text-3xl">{t.notes.related}</h2>
          <PostList items={related} t={t} lang={lang} />
        </section>
      )}

      {(newer || older) && (
        <nav aria-label="Previous and next" className="mt-16 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            {newer && (
              <Link href={`/${lang}/writing/${newer.post.slug}/`} className="group block">
                <span className="font-mono text-xs text-muted">{t.notes.previous}</span>
                <span lang={newer.fallback ? newer.post.lang : undefined} className="mt-1 block font-display text-2xl group-hover:underline group-hover:underline-offset-4">{newer.post.title}</span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {older && (
              <Link href={`/${lang}/writing/${older.post.slug}/`} className="group block">
                <span className="font-mono text-xs text-muted">{t.notes.next}</span>
                <span lang={older.fallback ? older.post.lang : undefined} className="mt-1 block font-display text-2xl group-hover:underline group-hover:underline-offset-4">{older.post.title}</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
