import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;
// A row on a panel: a small label and one sentence. A row can also link to a
// project page or a page path (e.g. "about/#certifications").
type Item = { label?: L; text: L; project?: string; path?: string };

type Source = {
  id: "explore" | "learn" | "try" | "build";
  word: L; // drawn on the thread as zeros and ones (its UTF-8 bits)
  statement: L; // typed out when the panel opens
  detail?: L;
  // Typed during the transition. Python only; identifiers stay in English,
  // strings change with the site language.
  code: { file: string; comment: string; prompt?: string; line: L; end?: string };
  panelTitle?: L;
  items: Item[];
  link?: { path: string; label: L };
};

const same = (v: string): L => ({ en: v, tr: v });

// Explore, learn, try, build. Turkish texts are Büşra's own words.
const sources: Source[] = [
  {
    id: "explore",
    word: { en: "Explore", tr: "Keşif" },
    statement: {
      en: "I follow what's new in the industry. When something gets my interest, I think about how I could use it for my own problems.",
      tr: "Sektördeki gelişmeleri takip ederim. İlgimi çeken bir şey olursa, onu kendi problemime nasıl uygulayabileceğimi düşünürüm.",
    },
    code: {
      file: "curious.py",
      comment: "#",
      line: { en: 'next_up = ["local LLM", "RAG", "agents", "MCP"]', tr: 'next_up = ["yerel LLM", "RAG", "agent", "MCP"]' },
    },
    items: [
      {
        label: { en: "Where I follow", tr: "Nereden takip ediyorum" },
        text: { en: "YouTube channels and posts from people in the industry", tr: "YouTube'da takip ettiğim kanallar ve sektördeki kişilerin paylaşımları" },
      },
      {
        label: { en: "What interests me now", tr: "Şu an ilgimi çekenler" },
        text: { en: "Running LLMs locally, RAG, agents and MCP", tr: "LLM'leri yerelde çalıştırmak, RAG, agent'lar ve MCP" },
      },
    ],
  },
  {
    id: "learn",
    word: { en: "Learn", tr: "Öğrenme" },
    statement: {
      en: "When I learn something new, I want to understand the basics first, at least the key terms. Then I move to practice.",
      tr: "Yeni bir konuyu öğrenirken önce temelini anlamak isterim, en azından terimlere aşina olurum. Sonra pratiğe geçerim.",
    },
    code: {
      file: "learn.py",
      comment: "#",
      line: { en: 'plan = ["basics", "docs", "practice"]', tr: 'plan = ["temel kavramlar", "dokümantasyon", "pratik"]' },
    },
    items: [
      {
        label: { en: "My sources", tr: "Kaynaklarım" },
        text: { en: "Official docs and AI tools", tr: "Resmi dokümantasyon ve yapay zeka araçları" },
      },
      {
        label: { en: "My order", tr: "Sıram" },
        text: { en: "Basics and key terms first, then practice", tr: "Önce temel bilgi ve terimler, sonra pratik" },
      },
    ],
  },
  {
    id: "try",
    word: { en: "Try", tr: "Deneme" },
    statement: {
      en: "I usually start with a small test, but it depends on the idea. Working code is not enough for me. I want to measure the results and back them up with data.",
      tr: "Önce küçük bir deneme yaparım, ama bu fikrin analizine göre değişir. Benim için kodun çalışması yetmez, sonucu ölçmek ve verilerle doğrulamak isterim.",
    },
    code: { file: "quality_gate.py", comment: "#", line: same("assert model_pr_auc >= baseline_pr_auc + 0.02") },
    items: [
      {
        label: { en: "How I try", tr: "Nasıl denerim" },
        text: { en: "A small test first, based on the idea", tr: "Fikrin analizine göre, önce küçük bir deneme" },
      },
      {
        label: { en: "What I check", tr: "Neye bakarım" },
        text: { en: "Not only the code, but the metrics and the data", tr: "Sadece koda değil, metriklere ve verilere" },
      },
      {
        label: { en: "An example", tr: "Bir örnek" },
        text: {
          en: "I tested the TaskFlow model on 9,202 real Jira issues. The gain was not confirmed, so my quality gate rejected it.",
          tr: "TaskFlow'daki modeli 9.202 gerçek Jira kaydıyla test ettim. Fark doğrulanmadığı için kurduğum kalite kapısı modeli reddetti.",
        },
        project: "taskflow-ai",
      },
    ],
  },
  {
    id: "build",
    word: { en: "Build", tr: "Üretim" },
    statement: {
      en: "I chose to publish some of my ideas on marketplaces as a challenge for myself. I wanted to finish the whole process, not only write the code.",
      tr: "Bazı fikirlerimi kendimi denemek için marketplace'lerde yayınlamayı seçtim. Sadece kod yazmak değil, işi baştan sona tamamlamak istedim.",
    },
    code: { file: "shipped.py", comment: "#", line: same('review = {"Moodverse": "approved", "NovaNote": "approved"}') },
    items: [
      {
        label: { en: "Getting ready", tr: "Gönderime hazırlık" },
        text: { en: "Cleaning up the code, testing and completing the submission steps", tr: "Kodu düzenlemek, testleri yapmak ve gönderim adımlarını tamamlamak" },
      },
      {
        label: { en: "Beyond the code", tr: "Kodun dışında" },
        text: { en: "Researching the market when needed", tr: "Gerekirse pazarı araştırıp analiz etmek" },
      },
      {
        label: { en: "The result", tr: "Sonuç" },
        text: {
          en: "The platforms reviewed my code and approved it. Moodverse is on CodeCanyon, NovaNote is on Codester.",
          tr: "Platformlar kodu inceleyip onayladı. Moodverse CodeCanyon'da, NovaNote Codester'da yayında.",
        },
      },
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
  panelTitle?: string;
  items: { label?: string; text: string; href?: string }[];
  link?: { href: string; label: string };
};

// `seriesStart` is kept for writing series links; unused by the panels for now.
export function getStages(lang: Locale, _seriesStart: Record<string, string> = {}): ResolvedStage[] {
  return sources.map((s) => ({
    id: s.id,
    word: s.word[lang],
    statement: s.statement[lang],
    detail: s.detail?.[lang],
    code: { ...s.code, line: s.code.line[lang] },
    panelTitle: s.panelTitle?.[lang],
    items: s.items.map((i) => ({
      label: i.label?.[lang],
      text: i.text[lang],
      href: i.project ? `/${lang}/projects/${i.project}/` : i.path ? `/${lang}/${i.path}` : undefined,
    })),
    link: s.link ? { href: `/${lang}/${s.link.path}`, label: s.link.label[lang] } : undefined,
  }));
}
