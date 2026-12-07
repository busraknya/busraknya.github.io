import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/PageHeading";
import { certifications, experience, skills } from "@/data/content";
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

      <div className="mx-auto max-w-[62ch] space-y-5 text-lg">
        {[t.about.p1, t.about.p2, t.about.p3, t.about.p4].map((p) => (
          <p key={p}>{p}</p>
        ))}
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
                  <span key={i}>{i}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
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
