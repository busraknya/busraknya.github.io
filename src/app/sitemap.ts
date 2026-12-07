import type { MetadataRoute } from "next";
import { projects } from "@/data/content";
import { getNotes } from "@/lib/blog";
import { locales } from "@/lib/i18n";
import { basePath, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Only real pages: sample writing is left out until it is replaced with your own.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteUrl}${basePath}/${path}`;
  return locales.flatMap((lang) => {
    const notes = getNotes(lang).filter((n) => !n.post.sample && !n.fallback);
    return [
      "",
      "about/",
      "projects/",
      "contact/",
      ...projects.map((p) => `projects/${p.id}/`),
      ...(notes.length ? ["writing/", ...notes.map((n) => `writing/${n.post.slug}/`)] : []),
    ].map((path) => ({ url: url(`${lang}/${path}`) }));
  });
}
