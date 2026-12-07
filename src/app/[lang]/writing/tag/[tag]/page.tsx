import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostList } from "@/components/notes/PostList";
import { PageHeading } from "@/components/ui/PageHeading";
import { getNotesByTag, getTags } from "@/lib/blog";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Params = Promise<{ lang: string; tag: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  // Static export needs at least one path. With no published writing yet, a
  // placeholder path is built; the page calls notFound(), so it is a 404 page.
  const params = locales.flatMap((lang) => getTags(lang).map((t) => ({ lang, tag: t.slug })));
  return params.length ? params : locales.map((lang) => ({ lang, tag: "_" }));
}

const decode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, tag } = await params;
  const l = lang as Locale;
  const info = getTags(l).find((x) => x.slug === decode(tag));
  if (!info) return {};
  const t = getDictionary(l);
  return pageMetadata({
    lang: l,
    path: `writing/tag/${info.slug}/`,
    title: `${t.notes.tagLabel}: ${info.tag} — ${t.meta.siteName}`,
    description: t.notes.description,
  });
}

export default async function TagPage({ params }: { params: Params }) {
  const { lang, tag } = await params;
  const l = lang as Locale;
  const t = getDictionary(l);
  const slug = decode(tag);
  const info = getTags(l).find((x) => x.slug === slug);
  if (!info) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-8 text-sm">
        <Link href={`/${l}/writing/`} className="text-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
          {t.notes.allNotes}
        </Link>
      </p>
      <PageHeading title={`#${info.tag}`} intro={t.notes.description} />
      <PostList items={getNotesByTag(l, slug)} t={t} lang={l} />
    </div>
  );
}
