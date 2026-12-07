import type { Locale } from "@/lib/i18n";
import { projects } from "./content";

type L = Record<Locale, string>;
// An example on a panel. `project` links the row to that project's page.
// An example on a panel. It can link to a project page, a page path (e.g. "about/#certifications"),
// or a writing series (linked only once its first part is published).
type Item = { text: L; project?: string; path?: string; pathLabel?: L; series?: string };

type Source = {
  id: "explore" | "learn" | "try" | "build";
  word: L; // drawn on the thread as zeros and ones (its UTF-8 bits)
  statement: L; // typed out when the panel opens
  detail?: L;
  // Typed during the transition. Identifiers stay in English like real code;
  // strings and comments change with the site language.
  code: { file: string; comment: string; prompt?: string; line: L; end?: string };
  panelTitle: L;
  items: Item[];
  link?: { path: string; label: L };
};

const short = (id: string): L => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`[hero] unknown project "${id}"`);
  return { en: p.name.en.split(" — ")[0], tr: p.name.tr.split(" — ")[0] };
};

// Explore, learn, try, build: the first two are "curious by nature", the last two "engineer by practice".
const sources: Source[] = [
  {
    id: "explore",
    word: { en: "Explore", tr: "Keşfet" },
    statement: {
      en: "I like keeping up with new tech and poking at it until I get how it works.",
      tr: "Yeni çıkan teknolojileri takip etmeyi, nasıl çalıştıklarını anlayana kadar kurcalamayı seviyorum.",
    },
    code: {
      file: "curious.ts",
      comment: "//",
      line: { en: 'const next = ["on-device ML", "local LLM", "vision models"]', tr: 'const next = ["cihaz üstü ML", "yerel LLM", "görsel modeller"]' },
      end: ";",
    },
    panelTitle: { en: "Things I got curious about", tr: "Merak ettiğim şeyler" },
    items: [
      { text: { en: "Can a model run on a phone without internet?", tr: "Bir model telefonda internetsiz çalışır mı?" }, project: "moodverse" },
      { text: { en: "What happens when a model I trained goes into a real app?", tr: "Kendi eğittiğim model gerçek bir uygulamada ne yapar?" }, project: "ai-screenshot-organizer" },
      { text: { en: "How far can an old computer go with a local LLM?", tr: "Eski bir bilgisayar yerel bir LLM'i ne kadar kaldırır?" }, series: "Home Lab" },
    ],
  },
  {
    id: "learn",
    word: { en: "Learn", tr: "Öğren" },
    statement: {
      en: "Then I sit down and actually learn it. Courses, docs, and whatever the data shows.",
      tr: "Sonra oturup gerçekten öğrenirim. Kurslar, dokümanlar, bir de verinin ne gösterdiği.",
    },
    code: { file: "resolve.ipynb", comment: "#", line: { en: 'df.groupby("category")["days_to_complete"].median()', tr: 'df.groupby("category")["days_to_complete"].median()' } },
    panelTitle: { en: "Where I learn", tr: "Nerelerden öğreniyorum" },
    items: [
      { text: { en: "Machine Learning Specialization, DeepLearning.AI & Stanford", tr: "Machine Learning Specialization, DeepLearning.AI & Stanford" }, path: "about/#certifications", pathLabel: { en: "2025", tr: "2025" } },
      { text: { en: "IBM Data Science Professional Certificate", tr: "IBM Data Science Professional Certificate" }, path: "about/#certifications", pathLabel: { en: "2024", tr: "2024" } },
      { text: { en: "My home lab notes, running an LLM on an old PC", tr: "Home lab notlarım, eski bir bilgisayarda yerel LLM" }, series: "Home Lab" },
    ],
    link: { path: "writing/", label: { en: "All writing", tr: "Tüm yazılar" } },
  },
  {
    id: "try",
    word: { en: "Try", tr: "Dene" },
    statement: {
      en: "Then I use it in a real project. That's usually when it clicks.",
      tr: "Sonra gerçek bir projede kullanırım. Genelde asıl o zaman kafama oturuyor.",
    },
    code: { file: "classifier.py", comment: "#", line: { en: 'model = models.mobilenet_v2(weights="IMAGENET1K_V1")', tr: 'model = models.mobilenet_v2(weights="IMAGENET1K_V1")' } },
    panelTitle: { en: "Things I've tried", tr: "Denediklerim" },
    items: [
      { text: { en: "PyTorch and FastAPI behind a React app", tr: "React uygulamasının arkasında PyTorch ve FastAPI" }, project: "ai-screenshot-organizer" },
      { text: { en: "TensorFlow Lite running entirely on the phone", tr: "Tamamen telefonda çalışan TensorFlow Lite" }, project: "moodverse" },
      { text: { en: "NestJS, Redis queues and offline sync with WorkManager", tr: "NestJS, Redis kuyrukları, WorkManager ile çevrimdışı senkronizasyon" }, project: "taskflow-ai" },
    ],
  },
  {
    id: "build",
    word: { en: "Build", tr: "Üret" },
    statement: {
      en: "And in the end I turn it into something people can actually use.",
      tr: "En sonunda da onu insanların gerçekten kullanabileceği bir şeye dönüştürürüm.",
    },
    detail: {
      en: "I designed, built and published two Android apps on my own.",
      tr: "İki Android uygulamasını tek başıma tasarlayıp yayınladım.",
    },
    code: { file: "Shipped.kt", comment: "//", line: { en: 'val shipped = listOf("Moodverse", "NovaNote")', tr: 'val shipped = listOf("Moodverse", "NovaNote")' } },
    panelTitle: { en: "Out there now", tr: "Yayında" },
    items: [
      { text: { en: "On CodeCanyon", tr: "CodeCanyon'da" }, project: "moodverse" },
      { text: { en: "On Codester", tr: "Codester'da" }, project: "novanote" },
      { text: { en: "Live demo", tr: "Canlı demo" }, project: "ai-screenshot-organizer" },
    ],
    link: { path: "projects/", label: { en: "All projects", tr: "Tüm projeler" } },
  },
];

export type ResolvedStage = {
  id: string;
  word: string;
  statement: string;
  detail?: string;
  code: { file: string; comment: string; prompt?: string; line: string; end?: string };
  panelTitle: string;
  items: { text: string; meta?: string; href?: string }[];
  link?: { href: string; label: string };
};

// `seriesStart` maps a series name to the path of its first published part.
export function getStages(lang: Locale, seriesStart: Record<string, string> = {}): ResolvedStage[] {
  return sources.map((s) => ({
    id: s.id,
    word: s.word[lang],
    statement: s.statement[lang],
    detail: s.detail?.[lang],
    code: { ...s.code, line: s.code.line[lang] },
    panelTitle: s.panelTitle[lang],
    items: s.items.map((i) => {
      const seriesPath = i.series ? seriesStart[i.series] : undefined;
      if (i.project) return { text: i.text[lang], meta: short(i.project)[lang], href: `/${lang}/projects/${i.project}/` };
      if (i.path) return { text: i.text[lang], meta: i.pathLabel?.[lang], href: `/${lang}/${i.path}` };
      if (seriesPath) return { text: i.text[lang], meta: i.series, href: `/${lang}/${seriesPath}` };
      return { text: i.text[lang], meta: i.series };
    }),
    link: s.link ? { href: `/${lang}/${s.link.path}`, label: s.link.label[lang] } : undefined,
  }));
}
