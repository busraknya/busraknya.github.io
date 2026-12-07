import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/PageHeading";
import { contact } from "@/data/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/site";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return pageMetadata({ lang, path: "contact/", title: `${t.contact.title} — ${t.meta.siteName}`, description: t.contact.description });
}

export default async function Contact({ params }: { params: Params }) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const rows = [
    { label: t.contact.email, value: t.contact.emailValue, href: `mailto:${contact.email}`, external: false },
    { label: t.contact.github, value: t.contact.githubValue, href: profile.github, external: true },
    { label: t.contact.linkedin, value: t.contact.linkedinValue, href: profile.linkedin, external: true },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeading title={t.contact.title} intro={t.contact.description} />
      <ul className="border-t border-line">
        {rows.map((r) => (
          <li key={r.label} className="border-b border-line">
            <a
              href={r.href}
              {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid grid-cols-1 gap-1 py-7 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12"
            >
              <span className="font-mono text-xs text-muted md:pt-2">{r.label}</span>
              <span className="font-display text-3xl leading-tight underline decoration-transparent underline-offset-8 transition-colors group-hover:decoration-line-strong">
                {r.value}
                {r.external && <span className="sr-only"> ({t.a11y.opensInNewTab})</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
