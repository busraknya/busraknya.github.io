import type { Dictionary } from "@/dictionaries/en";
import { profile } from "@/lib/site";

export function Footer({ t }: { t: Dictionary }) {
  const links = [
    { label: t.footer.github, href: profile.github },
    { label: t.footer.linkedin, href: profile.linkedin },
  ];

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line-strong underline-offset-4 hover:text-fg"
              >
                {link.label}
                <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
