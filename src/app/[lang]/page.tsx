import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { getStages } from "@/data/hero";
import { getAllSeries } from "@/lib/blog";
import { contact } from "@/data/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/site";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const l = (isLocale(lang) ? lang : "en") as Locale;
  const t = getDictionary(l);
  return pageMetadata({ lang: l, title: t.meta.title, description: t.meta.description });
}

export default async function Home({ params }: { params: Params }) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  // A series is linked once its first part is published (drafts and samples do not count).
  const seriesStart: Record<string, string> = Object.fromEntries(
    getAllSeries(lang).flatMap(({ name, parts }) => {
      const first = parts.find((n) => !n.post.sample && !n.post.draft);
      return first ? [[name, `writing/${first.post.slug}/`]] : [];
    }),
  );

  return (
    <Hero
      name={profile.name}
      headlineLines={t.home.headline}
      role={t.home.role}
      intro={t.home.intro}
      links={[
        { id: "email", label: t.contact.email, href: `mailto:${contact.email}`, external: false },
        { id: "linkedin", label: t.footer.linkedin, href: profile.linkedin, external: true },
        { id: "github", label: t.footer.github, href: profile.github, external: true },
      ]}
      stages={getStages(lang, seriesStart)}
      ui={t.home.ui}
    />
  );
}
