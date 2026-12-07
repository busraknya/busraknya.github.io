import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { locales, type Locale } from "./i18n";

// One piece = one folder in content/writing/, holding en.md and/or tr.md.
const DIR = path.join(process.cwd(), "content", "writing");

export type Post = {
  slug: string;
  lang: Locale;
  title: string;
  date: string; // YYYY-MM-DD
  description: string;
  category: string;
  tags: string[];
  featured: boolean;
  sample: boolean;
  draft: boolean; // only ever true in `npm run dev`; drafts never reach the built site
  updated?: string; // YYYY-MM-DD, for notes that keep growing
  series?: string; // plain name shared by both languages, e.g. "Home Lab"
  part?: number; // position inside the series, starting at 1
  image?: string;
  imageAlt?: string;
  readingMinutes: number;
  content: string;
};

// What a visitor sees for one piece: their language if it exists, otherwise the other one.
export type NoteItem = { post: Post; fallback: boolean; languages: Locale[] };

function fail(label: string, message: string): never {
  throw new Error(`[writing] ${label}: ${message}`);
}

function parseFile(slug: string, lang: Locale, full: string, label: string): Post | null {
  const { data, content } = matter(fs.readFileSync(full, "utf8"));
  for (const key of ["title", "date", "description", "category"]) {
    if (!data[key]) fail(label, `missing "${key}" in frontmatter`);
  }
  if (data.language && data.language !== lang) {
    fail(label, `language is "${data.language}" but the file is ${lang}.md`);
  }
  // Drafts show up while you write (`npm run dev`, with a "draft" label) and are left out of the build.
  const draft = data.draft === true;
  if (draft && process.env.NODE_ENV !== "development") return null;

  const day = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v));
  const date = day(data.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(label, `date "${date}" must look like 2026-11-02`);
  if (!draft && date > new Date().toISOString().slice(0, 10)) return null; // scheduled for later
  const updated = data.updated ? day(data.updated) : undefined;
  if (updated && !/^\d{4}-\d{2}-\d{2}$/.test(updated)) fail(label, `updated "${updated}" must look like 2026-11-02`);
  if (data.series && !(Number.isInteger(data.part) && data.part > 0)) fail(label, `"series" needs a "part" number (1, 2, 3...)`);

  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    lang,
    title: String(data.title),
    date,
    description: String(data.description),
    category: String(data.category),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: data.featured === true,
    sample: data.sample === true,
    draft,
    updated: updated && updated !== date ? updated : undefined,
    series: data.series ? String(data.series) : undefined,
    part: data.series ? Number(data.part) : undefined,
    image: data.image ? String(data.image) : undefined,
    imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    content,
  };
}

let cache: Post[] | null = null;

function allPosts(): Post[] {
  // In development the files are read again on every request, so a saved note shows up on refresh.
  if (cache && process.env.NODE_ENV !== "development") return cache;
  const out: Post[] = [];
  if (fs.existsSync(DIR)) {
    for (const entry of fs.readdirSync(DIR, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      for (const lang of locales) {
        const full = path.join(DIR, entry.name, `${lang}.md`);
        if (!fs.existsSync(full)) continue;
        const post = parseFile(entry.name, lang, full, `content/writing/${entry.name}/${lang}.md`);
        if (post) out.push(post);
      }
    }
  }
  cache = out;
  return out;
}

export function getNotes(lang: Locale): NoteItem[] {
  const bySlug = new Map<string, Post[]>();
  for (const p of allPosts()) bySlug.set(p.slug, [...(bySlug.get(p.slug) ?? []), p]);
  return [...bySlug.values()]
    .map((versions) => {
      const own = versions.find((v) => v.lang === lang);
      return { post: own ?? versions[0], fallback: !own, languages: versions.map((v) => v.lang) };
    })
    .sort((a, b) => (a.post.date < b.post.date ? 1 : -1));
}

export function getSlugs(): string[] {
  return [...new Set(allPosts().map((p) => p.slug))];
}

export function getNote(lang: Locale, slug: string): NoteItem | undefined {
  return getNotes(lang).find((n) => n.post.slug === slug);
}

export function getRelated(lang: Locale, slug: string, limit = 3): NoteItem[] {
  const notes = getNotes(lang);
  const current = notes.find((n) => n.post.slug === slug)?.post;
  if (!current) return [];
  return notes
    .filter((n) => n.post.slug !== slug)
    .map((n) => ({
      n,
      score: n.post.tags.filter((t) => current.tags.includes(t)).length * 2 + (n.post.category === current.category ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.n);
}

export function getAdjacent(lang: Locale, slug: string): { newer?: NoteItem; older?: NoteItem } {
  const notes = getNotes(lang);
  const i = notes.findIndex((n) => n.post.slug === slug);
  return { newer: notes[i - 1], older: notes[i + 1] };
}

// ---- tags ----
// Tags are plain names shared by both language versions (Kotlin, Markdown, ...),
// so the same piece carries the same tags in English and Turkish.
export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}

export function getTags(lang: Locale): { tag: string; slug: string; count: number }[] {
  const map = new Map<string, { tag: string; slug: string; count: number }>();
  for (const { post } of getNotes(lang)) {
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      const hit = map.get(slug);
      if (hit) hit.count++;
      else map.set(slug, { tag, slug, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getNotesByTag(lang: Locale, slug: string): NoteItem[] {
  return getNotes(lang).filter((n) => n.post.tags.some((t) => tagSlug(t) === slug));
}

// ---- series ----
// A series is a run of notes on one topic, read in order (for example a home lab, step by step).
export function getSeries(lang: Locale, name: string): NoteItem[] {
  return getNotes(lang)
    .filter((n) => n.post.series === name)
    .sort((a, b) => (a.post.part ?? 0) - (b.post.part ?? 0));
}

export function getAllSeries(lang: Locale): { name: string; parts: NoteItem[] }[] {
  const names = [...new Set(getNotes(lang).flatMap((n) => (n.post.series ? [n.post.series] : [])))];
  return names.map((name) => ({ name, parts: getSeries(lang, name) }));
}
