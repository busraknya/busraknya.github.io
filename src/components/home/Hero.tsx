"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { ResolvedStage } from "@/data/hero";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/Icons";

type Ui = {
  threadLabel: string;
  openSection: string;
  close: string;
  skip: string;
  newTab: string;
  digitsComment: string;
  next: string;
};
type HomeLink = { id: "email" | "linkedin" | "github"; label: string; href: string; external: boolean };
const ICONS = { email: MailIcon, linkedin: LinkedinIcon, github: GithubIcon };
type Props = {
  name: string;
  headlineLines: string[];
  role: string;
  intro: string[];
  links: HomeLink[];
  stages: ResolvedStage[];
  ui: Ui;
};
type Mode = "idle" | "running" | "open";
type Code = { phase: "decode" | "type" | "done"; decoded: string; rest: string; typed: string };

const PATH = "M160 0C60 40 40 90 150 110S290 150 200 200S40 250 130 300S290 350 200 400S90 450 170 520";
const bitsOf = (ch: string) =>
  Array.from(new TextEncoder().encode(ch)).map((b) => b.toString(2).padStart(8, "0")).join("");
const spaced = (bits: string) => bits.match(/.{8}/g)?.join(" ") ?? "";
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The whole sentence is laid out from the start and the untyped part is only hidden,
// so lines never jump while typing and the final line breaks are already balanced.
function Typed({ text, chars, className = "" }: { text: string; chars: number; className?: string }) {
  const n = Math.max(0, Math.min(chars, text.length));
  return (
    <span className={`block ${className}`}>
      <span aria-hidden="true">
        {text.slice(0, n)}
        {n > 0 && n < text.length && <span className="caret -mr-[9px] ml-0.5" />}
        <span className="invisible">{text.slice(n)}</span>
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

// Strings are set in the muted color, everything else in the text color: just enough to read as code.
// An opening quote without its closing one (while typing) is treated as a string too.
// A trailing "// ..." or "# ..." comment outside a string is muted as well.
function CodeLine({ text }: { text: string }) {
  const m = text.match(/^((?:[^"]|"[^"]*")*?)(\s(?:\/\/|#|--)\s.*)$/);
  const code = m ? m[1] : text;
  const comment = m ? m[2] : "";
  return (
    <>
      {code.split(/("[^"]*"?)/).map((part, k) =>
        part.startsWith('"') ? (
          <span key={k} className="text-muted">
            {part}
          </span>
        ) : (
          part
        ),
      )}
      {comment && <span className="text-muted">{comment}</span>}
    </>
  );
}

export function Hero({ name, headlineLines, role, intro, links, stages, ui }: Props) {
  // The thread is drawn with the real UTF-8 bits of each stage word.
  const bits = useMemo(() => {
    let start = 0;
    return stages.map((s) => {
      const chars = Array.from(s.word);
      const charBits = chars.map(bitsOf);
      const str = charBits.join("");
      const out = { chars, charBits, str, start, end: start + str.length };
      start += str.length;
      return out;
    });
  }, [stages]);
  const total = bits[bits.length - 1].end;
  const owner = useMemo(() => bits.flatMap((b, i) => Array<number>(b.str.length).fill(i)), [bits]);
  const introLens = intro.map((l) => l.length);
  const introTotal = introLens.reduce((a, b) => a + b, 0);

  const [points, setPoints] = useState<{ x: number; y: number; lx: number; ly: number; anchor: "start" | "middle" | "end" }[]>([]);
  const [visible, setVisible] = useState<boolean[]>(() => stages.map(() => false));
  const [introChars, setIntroChars] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [touched, setTouched] = useState(false); // until the first touch, the dots softly invite a click
  const [mode, setMode] = useState<Mode>("idle");
  const [active, setActive] = useState(0);
  const [code, setCode] = useState<Code>({ phase: "decode", decoded: "", rest: "", typed: "" });
  const [stmtChars, setStmtChars] = useState(0);

  const slotRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const spans = useRef<Element[]>([]);
  const timers = useRef<number[]>([]);
  const raf = useRef<number | null>(null);
  const introState = useRef<"idle" | "playing" | "done">("idle");
  const introRaf = useRef<number | null>(null);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  }, []);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const paint = useCallback(
    (upTo: number, sel: number | null) => {
      spans.current.forEach((el, k) => {
        el.classList.toggle("on", k < upTo);
        el.classList.toggle("sel", sel !== null && owner[k] === sel);
      });
    },
    [owner],
  );
  const reveal = useCallback((upTo: number) => {
    spans.current.forEach((el, k) => el.classList.toggle("rv", k < upTo));
  }, []);

  // Measure once fonts are ready: stretch the digits over the path, place the points.
  useEffect(() => {
    let cancelled = false;
    const measure = () => {
      const path = pathRef.current, text = textRef.current, svg = svgRef.current;
      if (cancelled || !path || !text || !svg) return;
      text.style.letterSpacing = "0px";
      const len = path.getTotalLength();
      const natural = text.getComputedTextLength();
      if (natural > 0) text.style.letterSpacing = `${(len - natural * 0.985) / total}px`;
      spans.current = Array.from(svg.querySelectorAll("tspan"));
      // Put each word on the side of its dot where the digits are not.
      const samples: { x: number; y: number }[] = [];
      for (let l = 0; l <= len; l += 3) {
        const q = path.getPointAtLength(l);
        samples.push({ x: q.x, y: q.y });
      }
      type Box = { lx: number; ly: number; anchor: "start" | "middle" | "end"; x0: number; x1: number; y0: number; y1: number };
      const hits = (r: Box) => samples.filter((q) => q.x > r.x0 - 6 && q.x < r.x1 + 6 && q.y > r.y0 - 6 && q.y < r.y1 + 6).length;
      setPoints(
        bits.map((b, i) => {
          const p = path.getPointAtLength(((b.start + b.end) / 2 / total) * len);
          const w = Array.from(stages[i].word).length * 8.4;
          const right: Box = { lx: p.x + 18, ly: p.y + 5, anchor: "start", x0: p.x + 18, x1: p.x + 18 + w, y0: p.y - 9, y1: p.y + 9 };
          const left: Box = { lx: p.x - 18, ly: p.y + 5, anchor: "end", x0: p.x - 18 - w, x1: p.x - 18, y0: p.y - 9, y1: p.y + 9 };
          const above: Box = { lx: p.x, ly: p.y - 20, anchor: "middle", x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - 34, y1: p.y - 16 };
          const below: Box = { lx: p.x, ly: p.y + 30, anchor: "middle", x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y + 16, y1: p.y + 34 };
          const aboveLeft: Box = { lx: p.x - 8, ly: p.y - 20, anchor: "end", x0: p.x - 8 - w, x1: p.x - 8, y0: p.y - 34, y1: p.y - 16 };
          const aboveRight: Box = { lx: p.x + 8, ly: p.y - 20, anchor: "start", x0: p.x + 8, x1: p.x + 8 + w, y0: p.y - 34, y1: p.y - 16 };
          const belowLeft: Box = { lx: p.x - 8, ly: p.y + 30, anchor: "end", x0: p.x - 8 - w, x1: p.x - 8, y0: p.y + 16, y1: p.y + 34 };
          const belowRight: Box = { lx: p.x + 8, ly: p.y + 30, anchor: "start", x0: p.x + 8, x1: p.x + 8 + w, y0: p.y + 16, y1: p.y + 34 };
          // The usual side comes first, so it wins whenever it is clear.
          const order =
            p.x < 160
              ? [left, right, above, below, aboveLeft, aboveRight, belowLeft, belowRight]
              : [right, left, above, below, aboveRight, aboveLeft, belowRight, belowLeft];
          const best = order.reduce((a2, c) => (hits(c) < hits(a2) ? c : a2), order[0]);
          return { x: p.x, y: p.y, lx: best.lx, ly: best.ly, anchor: best.anchor };
        }),
      );
    };
    Promise.resolve(document.fonts?.ready).then(() => requestAnimationFrame(measure));
    return () => {
      cancelled = true;
    };
  }, [bits, total, stages]);

  const completeIntro = useCallback(() => {
    if (introState.current === "done") return;
    if (introRaf.current !== null) cancelAnimationFrame(introRaf.current);
    introRaf.current = null;
    introState.current = "done";
    reveal(total);
    setVisible(stages.map(() => true));
    setIntroChars(introTotal);
    setIntroDone(true);
  }, [reveal, total, stages, introTotal]);

  // Opening animation: the thread writes itself, the intro text types alongside it.
  useEffect(() => {
    if (!points.length || introState.current !== "idle") return;
    if (reduced()) {
      completeIntro();
      return;
    }
    introState.current = "playing";
    const t0 = performance.now();
    let shownCount = 0;
    let lastChars = -1;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 2600);
      const upTo = Math.round(total * easeInOut(p));
      reveal(upTo);
      const count = bits.filter((b) => upTo >= (b.start + b.end) / 2).length;
      if (count !== shownCount) {
        shownCount = count;
        setVisible(bits.map((_, i) => i < count));
      }
      const chars = Math.floor(introTotal * Math.min(1, p * 1.15));
      if (chars !== lastChars) {
        lastChars = chars;
        setIntroChars(chars);
      }
      if (p < 1) introRaf.current = requestAnimationFrame(step);
      else completeIntro();
    };
    introRaf.current = requestAnimationFrame(step);
    return () => {
      if (introState.current === "playing") {
        if (introRaf.current !== null) cancelAnimationFrame(introRaf.current);
        introRaf.current = null;
        introState.current = "idle";
      }
    };
  }, [points, bits, total, introTotal, reveal, completeIntro]);

  useEffect(() => {
    if (!points.length) return;
    if (mode === "idle") paint(0, hover);
    if (mode === "open") paint(bits[active].end, null);
  }, [points, mode, hover, active, bits, paint]);

  useEffect(() => clearAll, [clearAll]);

  // The opening sentence of a panel types itself out.
  useEffect(() => {
    if (mode !== "open") return;
    const full = stages[active].statement.length;
    if (reduced()) {
      setStmtChars(full);
      return;
    }
    setStmtChars(0);
    let n = 0;
    const perTick = Math.max(1, Math.ceil(full / 75)); // long sentences still finish in about 1.2s
    const id = window.setInterval(() => {
      n = Math.min(full, n + perTick);
      setStmtChars(n);
      if (n >= full) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [mode, active, stages]);

  const finish = useCallback(
    (i: number) => {
      clearAll();
      setActive(i);
      setMode("open");
    },
    [clearAll],
  );

  function run(i: number) {
    clearAll();
    setActive(i);
    setMode("running");
    const b = bits[i];

    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 600);
      paint(Math.round(b.end * easeOut(p)), null);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);

    let n = 0;
    const decode = () => {
      setCode({ phase: "decode", decoded: b.chars.slice(0, n).join(""), rest: b.charBits.slice(n, n + 3).map(spaced).join(" "), typed: "" });
      if (n < b.chars.length) {
        n++;
        later(decode, 55);
      } else later(type, 150);
    };
    const line = stages[i].code.line;
    let m = 0;
    const type = () => {
      setCode({ phase: "type", decoded: stages[i].word, rest: "", typed: line.slice(0, m) });
      if (m < line.length) {
        m++;
        later(type, 14);
      } else {
        setCode({ phase: "done", decoded: stages[i].word, rest: "", typed: line });
        later(() => finish(i), 450);
      }
    };
    later(decode, 200);
  }

  // On a phone the text sits above the thread. Tapping a word brings the text into view,
  // and closing the panel brings the thread back. Nothing moves when it is already visible.
  function scrollOptions(): ScrollIntoViewOptions {
    return { behavior: reduced() ? "auto" : "smooth" };
  }
  function bringSlotIntoView() {
    const el = slotRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.6) el.scrollIntoView({ ...scrollOptions(), block: "start" });
  }
  function bringThreadIntoView() {
    const el = svgRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mid = (r.top + r.bottom) / 2;
    if (mid < 72 || mid > window.innerHeight) el.scrollIntoView({ ...scrollOptions(), block: "center" });
  }

  function select(i: number) {
    if (mode === "running") return;
    setTouched(true);
    completeIntro();
    bringSlotIntoView();
    if (reduced()) finish(i);
    else run(i);
  }

  function close() {
    clearAll();
    setMode("idle");
    window.setTimeout(bringThreadIntoView, 60); // wait for the intro text to replace the panel
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (introState.current === "playing") completeIntro();
      else if (mode === "running") finish(active);
      else if (mode === "open") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const stage = stages[active];
  const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <div
      className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 pb-8 pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pt-20"
      onPointerDown={() => {
        if (introState.current === "playing") completeIntro();
        else if (mode === "running") finish(active);
      }}
    >
      <div className="contents lg:block">
        <div className="order-1 text-center lg:order-none lg:text-left">
        <h1 className="whitespace-nowrap font-display text-[clamp(2.75rem,11.5vw,6.25rem)] leading-none tracking-tight">{name}</h1>
        <p className="mt-6 text-xl font-medium leading-snug">
          {headlineLines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </p>
        <p className="mt-2 text-muted">{role}</p>
        </div>

        <div ref={slotRef} className="order-3 mx-auto w-full max-w-[44ch] scroll-mt-24 lg:order-none lg:mx-0 lg:mt-8 lg:min-h-[18rem]" aria-live="polite">
          {mode === "idle" && (
            <div className="text-center lg:text-left">
              <div className="text-balance text-[1.05rem] leading-relaxed">
                <Typed text={intro[0]} chars={introChars} />
                <Typed text={intro[1]} chars={introChars - introLens[0]} className="mt-2 text-muted" />
              </div>
              <ul className={`mt-6 flex justify-center gap-3 lg:justify-start ${introDone ? "reveal-up" : "invisible"}`}>
                {links.map((l) => {
                  const Icon = ICONS[l.id];
                  return (
                    <li key={l.id}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        aria-label={l.label}
                        title={l.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-colors hover:bg-fg hover:text-bg"
                      >
                        <Icon size={18} />
                        {l.external && <span className="sr-only"> ({ui.newTab})</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {mode === "running" && (
            <div>
              <div aria-hidden="true" className="min-h-[7rem] rounded-md border border-line-strong p-4 font-mono text-[13px] leading-7">
                <span className="text-muted">
                  {stage.code.comment} {code.phase === "decode" ? ui.digitsComment : stage.code.file}
                </span>
                <br />
                {code.phase === "decode" ? (
                  <>
                    <span className="text-lg font-bold">{code.decoded}</span>{" "}
                    <span className="text-muted">{code.rest}</span>
                  </>
                ) : (
                  <>
                    {stage.code.prompt && <span className="text-muted">{stage.code.prompt}</span>}
                    <CodeLine text={code.typed} />
                    {code.phase !== "done" ? (
                      <span className="caret" />
                    ) : (
                      stage.code.end && <span className="semi-pop inline-block text-[1.6em] leading-none">{stage.code.end}</span>
                    )}
                  </>
                )}
              </div>
              <p className="mt-3 text-xs text-muted">{ui.skip}</p>
            </div>
          )}

          {mode === "open" && (
            <div key={`p-${active}`} className="border-l-2 border-fg pl-5 text-left">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs text-muted">
                  {active + 1}/{stages.length} · {stage.word}
                </p>
                <button
                  type="button"
                  onClick={close}
                  aria-label={ui.close}
                  className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line-strong transition-colors hover:bg-fg hover:text-bg"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
              <Typed text={stage.statement} chars={stmtChars} className="mt-1 text-balance font-display text-[1.75rem] leading-tight" />
              {stage.detail && <p className="reveal-up mt-3 text-sm text-muted" style={delay(450)}>{stage.detail}</p>}
              <h2 className="reveal-up mt-6 text-sm font-medium" style={delay(650)}>{stage.panelTitle}</h2>
              <ul className="mt-2 border-t border-line">
                {stage.items.map((it, k) => (
                  <li key={it.text} className="reveal-up border-b border-line" style={delay(750 + k * 120)}>
                    {it.href ? (
                      <Link href={it.href} className="group block py-3">
                        <span className="block text-[0.95rem] group-hover:underline group-hover:decoration-line-strong group-hover:underline-offset-4">{it.text}</span>
                        <span className="mt-1 block font-mono text-xs text-muted transition-colors group-hover:text-fg">
                          {it.meta} <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    ) : (
                      <span className="block py-3">
                        <span className="block text-[0.95rem]">{it.text}</span>
                        {it.meta && <span className="mt-1 block font-mono text-xs text-muted">{it.meta}</span>}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="reveal-up mt-5 flex flex-wrap items-center justify-between gap-4 text-sm" style={delay(850 + stage.items.length * 120)}>
                {stage.link ? (
                  <Link href={stage.link.href} className="underline decoration-line-strong underline-offset-4 hover:text-muted">
                    {stage.link.label} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span />
                )}
                {active < stages.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      select(active + 1);
                    }}
                    className="rounded-full border border-line-strong px-4 py-1.5 transition-colors hover:bg-fg hover:text-bg"
                  >
                    {ui.next}: {stages[active + 1].word} <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <noscript className="order-4 lg:order-none">
          <ul className="mt-6 space-y-3">
            {stages.map((s) => (
              <li key={s.id}>
                <strong>{s.word}</strong>: {s.statement} {s.detail}
              </li>
            ))}
          </ul>
        </noscript>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 320 520"
        role="group"
        aria-label={ui.threadLabel}
        data-dim={mode !== "idle"}
        data-running={mode === "running"}
        className={`hat order-2 mx-auto w-full max-w-[16rem] overflow-visible text-fg lg:order-none lg:max-w-sm ${introDone && !touched && mode === "idle" ? "attn" : ""}`}
      >
        <defs>
          <path id="hat-path" ref={pathRef} d={PATH} />
        </defs>
        <text ref={textRef} className="hat-text" aria-hidden="true">
          <textPath href="#hat-path">
            {bits.flatMap((b, i) => b.str.split("").map((ch, k) => <tspan key={`${i}-${k}`}>{ch}</tspan>))}
          </textPath>
        </text>
        {points.map((p, i) => (
          <g
            key={stages[i].id}
            className="hat-pt"
            style={{ "--i": i } as CSSProperties}
            role="button"
            tabIndex={visible[i] ? 0 : -1}
            aria-label={`${ui.openSection} ${stages[i].word}`}
            aria-expanded={mode === "open" && active === i}
            data-shown={visible[i]}
            data-on={mode === "idle" ? hover === i : active === i}
            onClick={(e) => {
              e.stopPropagation();
              select(i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                select(i);
              }
            }}
            onMouseEnter={() => {
              setTouched(true);
              setHover(i);
            }}
            onMouseLeave={() => setHover(null)}
            onFocus={() => {
              setTouched(true);
              setHover(i);
            }}
            onBlur={() => setHover(null)}
          >
            <circle cx={p.x} cy={p.y} r={16} fill="transparent" />
            <circle className="hat-ring" cx={p.x} cy={p.y} r={11} />
            <circle cx={p.x} cy={p.y} r={4.5} fill="currentColor" />
            <text className="hat-label" x={p.lx} y={p.ly} textAnchor={p.anchor}>
              {stages[i].word}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
