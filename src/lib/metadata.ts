import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";
import { basePath } from "./site";

type Options = {
  lang: Locale;
  path?: string; // e.g. "about/" (no leading slash)
  title: string;
  description: string;
  translated?: boolean; // true when the same page exists in every language
  type?: "website" | "article";
  publishedTime?: string;
  image?: string;
};

export function pageMetadata({ lang, path = "", title, description, translated = true, type = "website", publishedTime, image }: Options): Metadata {
  const url = (code: string) => `${basePath}/${code}/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url(lang),
      ...(translated
        ? { languages: { ...Object.fromEntries(locales.map((c) => [c, url(c)])), "x-default": url("en") } }
        : {}),
    },
    openGraph: {
      type,
      title,
      description,
      url: url(lang),
      locale: lang === "tr" ? "tr_TR" : "en_US",
      ...(publishedTime ? { publishedTime } : {}),
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function formatDate(date: string, lang: Locale): string {
  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
