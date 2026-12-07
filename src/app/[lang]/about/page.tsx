import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/PageHeading";
import { certifications, domains, education, experience, skills } from "@/data/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return pageMetadata({ lang, path: "about/", title: `${t.about.title} — ${t.meta.siteName}`, description: t.about.p1 });
}

export default async function About({ params }: { params: Params }) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeading title={t.about.heading} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="max-w-[60ch] space-y-5 text-lg">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>
        <section aria-labelledby="areas">
          <h2 id="areas" className="mb-4 font-display text-2xl">{t.about.areas}</h2>
          <ul className="border-t border-line">
            {domains.map((d) => (
              <li key={d.id} className="border-b border-line py-4">
                <p className="font-medium">{d.name[lang]}</p>
                <p className="mt-1 font-mono text-xs text-muted">{d.tech[lang]}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="experience" className="mt-20">
        <h2 id="experience" className="mb-6 font-display text-4xl">{t.about.experience}</h2>
        <ul className="border-t border-line">
          {experience.map((e) => (
            <li key={e.id} className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
              <p className="font-mono text-xs text-muted md:pt-1.5">{e.period[lang]}</p>
              <div>
                <h3 className="font-display text-2xl leading-tight">
                  {e.role[lang]}
                  {e.org && <span className="text-muted"> · {e.org}</span>}
                </h3>
                <p className="mt-3 max-w-[62ch]">{e.description[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stack" className="mt-20">
        <h2 id="stack" className="mb-6 font-display text-4xl">{t.about.stack}</h2>
        <dl className="border-t border-line">
          {skills.map((g) => (
            <div key={g.id} className="grid grid-cols-1 gap-2 border-b border-line py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
              <dt className="text-sm text-muted">{t.about.skillGroups[g.id]}</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1">
                {g.items.map((i) => (
                  <span key={typeof i === "string" ? i : i.en}>{typeof i === "string" ? i : i[lang]}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="education" className="mt-20">
        <h2 id="education" className="mb-6 font-display text-4xl">{t.about.education}</h2>
        <div className="grid grid-cols-1 gap-3 border-y border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
          <p className="font-mono text-xs text-muted md:pt-1.5">{education.period}</p>
          <div>
            <h3 className="font-display text-2xl leading-tight">{education.school}</h3>
            <p className="mt-2">{education.degree[lang]} <span className="text-muted">· {education.place[lang]}</span></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="certifications" className="mt-20">
        <h2 id="certifications" className="mb-6 font-display text-4xl">{t.about.certifications}</h2>
        <ul className="border-t border-line">
          {certifications.map((c) => (
            <li key={c.href} className="grid grid-cols-1 gap-2 border-b border-line py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
              <p className="font-mono text-xs text-muted md:pt-1">{c.date[lang]}</p>
              <p>
                <span className="font-medium">{c.name}</span> <span className="text-muted">· {c.issuer}</span>{" "}
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-sm underline decoration-line-strong underline-offset-4 hover:text-muted">
                  {t.about.certificate}
                  <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
