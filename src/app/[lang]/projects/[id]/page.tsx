import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, loc } from "@/data/content";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { basePath } from "@/lib/site";

type Params = Promise<{ lang: string; id: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, id: p.id })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, id } = await params;
  const l = lang as Locale;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const t = getDictionary(l);
  return pageMetadata({
    lang: l,
    path: `projects/${id}/`,
    title: `${project.name[l]} — ${t.meta.siteName}`,
    description: project.problem[l],
  });
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { lang, id } = await params;
  const l = lang as Locale;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();
  const project = projects[index];
  const t = getDictionary(l);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  // Only the parts that exist are shown.
  const rows = [
    { key: "problem", label: t.projects.problem, text: project.problem[l] },
    { key: "approach", label: t.projects.approach, text: project.approach[l] },
    ...(project.hardPart ? [{ key: "hardPart", label: t.projects.hardPart, text: project.hardPart[l] }] : []),
    ...(project.result ? [{ key: "result", label: t.projects.result, text: project.result[l] }] : []),
  ];
  const phone = project.category === "mobile";

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-8 text-sm">
        <Link href={`/${l}/projects/`} className="text-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
          ← {t.projects.back}
        </Link>
      </p>

      <header className="mb-10">
        <h1 className="break-words font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] tracking-tight">{project.name[l]}</h1>
        <p className="mt-3 font-mono text-xs text-muted">{loc(project.kind, l)}</p>
        {project.links && project.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 text-sm transition-colors hover:bg-fg hover:text-bg"
                >
                  {loc(link.label, l)}
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.images && project.images.length > 0 && (
        <ul className="relative mb-12 flex gap-4 overflow-x-auto pb-2">
          {project.images.map((img) => (
            <li key={img.src} className="flex-none">
              <a href={`${basePath}${img.src}`} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-85">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${basePath}${img.src}`}
                  alt={img.alt[l]}
                  loading="lazy"
                  className={`${phone ? "h-80 sm:h-[26rem]" : "h-56 sm:h-80"} w-auto rounded-md border border-line`}
                />
                <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <dl className="border-t border-line">
        {rows.map((r) => (
          <div key={r.key} className="grid grid-cols-1 gap-2 border-b border-line py-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
            <dt className="font-mono text-xs text-muted md:pt-1.5">{r.label}</dt>
            <dd className="max-w-[62ch] text-lg">{r.text}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {(prev || next) && (
        <nav aria-label="Previous and next project" className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:mt-16 sm:gap-6 sm:pt-8">
          <div>
            {prev && (
              <Link href={`/${l}/projects/${prev.id}/`} className="group block">
                <span className="font-mono text-xs text-muted">{t.projects.previous}</span>
                <span className="mt-1 block font-display text-base leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-2xl">{prev.name[l].split(" — ")[0]}</span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {next && (
              <Link href={`/${l}/projects/${next.id}/`} className="group block">
                <span className="font-mono text-xs text-muted">{t.projects.next}</span>
                <span className="mt-1 block font-display text-base leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-2xl">{next.name[l].split(" — ")[0]}</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
