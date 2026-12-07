import type { Metadata } from "next";
import { ProjectList } from "@/components/projects/ProjectList";
import { PageHeading } from "@/components/ui/PageHeading";
import { loc, projects } from "@/data/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/site";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return pageMetadata({ lang, path: "projects/", title: `${t.projects.title} — ${t.meta.siteName}`, description: t.projects.description });
}

export default async function Projects({ params }: { params: Params }) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const items = projects.map((p) => ({
    id: p.id,
    category: p.category,
    kind: loc(p.kind, lang),
    name: p.name[lang],
    summary: p.problem[lang],
    tags: p.tags,
    href: `/${lang}/projects/${p.id}/`,
  }));

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeading title={t.projects.title} intro={t.projects.description} />
      <ProjectList
        projects={items}
        detailsLabel={t.projects.details}
        filters={{ label: t.projects.filterLabel, all: t.projects.all, mobile: t.projects.mobile, web: t.projects.web, ml: t.projects.ml }}
      />
      <p className="mt-10">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-muted">
          {t.projects.moreOnGithub}
          <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
        </a>
      </p>
    </div>
  );
}
