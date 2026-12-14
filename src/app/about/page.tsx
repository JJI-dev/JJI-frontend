"use client";

/*
  JJI About — 섹션마다 화면을 크게 쓰고, 스크롤을 길게 가져가는 구성
  참고: studio-jt.co.kr/agency (큰 타이틀 · 숫자) · itddaa.com/about (말하듯 쓴 문장 · 흐르는 글자) · hobro.digital (모션)

  01 Hero        — 거대한 JJI 글자가 한 자씩 올라오고, 스크롤하면 커지며 흐려짐 + 회전하는 원형 글자
  02 Statement   — 화면 고정, 스크롤하는 만큼 단어가 회색 → 검정으로 칠해짐
  03 Marquee     — 검정 띠 두 줄, 스크롤 방향에 따라 서로 반대로 흐름
  04 Studios     — 화면 고정 + 가로 스크롤 (NE · MO · CAREER · SPACE 패널)
  05 Numbers     — 화면에 들어오면 숫자가 올라감
  06 Process     — 화면 고정, 스크롤에 따라 Plan → Design → Dev 로 큰 단어가 바뀜
  07 Rules       — 한 줄씩 가려졌다 올라오고 밑줄이 그어짐
  08 Contact     — 검정 화면, 마우스를 따라오는 Project Request 버튼

  ※ 문구는 아래 상수에 모여 있음 — 자유롭게 고치세요
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence, animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from "framer-motion";
import PageShell from "@/components/PageShell";
import { Arrow } from "@/components/SiteNav";
import CopyEmail from "@/components/CopyEmail";

/* ── 문구 ───────────────────────────────── */
const HERO_SUB = ["기획도 하고, 그림도 그리고,", "코드도 짭니다."];

const STATEMENT =
  "머릿속에만 두면 아무 일도 안 생기더라고요. 그래서 일단 그려보고, 만들어보고, 안 되면 다시 합니다. 그렇게 쌓인 것들을 여기 모아뒀어요.";

const MARQUEE = ["Plan", "Draw", "Design", "Build", "Fix", "Again"];

const STUDIOS = [
  { no: "01", name: "NE", sub: "Canvas Studio", text: ["손으로 그리는 쪽.", "3D, 일러스트, 그래픽, 영상까지", "궁금한 건 일단 그려봅니다."], tags: ["3D", "Illustration", "Graphics", "Video"], href: "https://ne.jji.kr", host: "ne.jji.kr", bg: "#ededed", fg: "#000" },
  { no: "02", name: "MO", sub: "Product Studio", text: ["실제로 쓰이는 걸 만드는 쪽.", "브랜딩부터 화면, 개발까지", "손에 붙을 때까지 고칩니다."], tags: ["Branding", "UIUX", "Web", "App"], href: "https://mo.jji.kr", host: "mo.jji.kr", bg: "#0a0a0a", fg: "#fff" },
  { no: "03", name: "CAREER", sub: "Work Record", text: ["일해온 기록.", "서비스 기획과 프로젝트 관리,", "앱 몇 개를 세상에 내보냈어요."], tags: ["Service Planning", "PM", "Data"], href: "https://career.jji.kr", host: "career.jji.kr", bg: "#fff", fg: "#000" },
  { no: "04", name: "SPACE", sub: "Personal Archive", text: ["사적인 쪽.", "일상 기록, 갖고 싶은 것들,", "잡다한 수집품을 쌓아둡니다."], tags: ["Log", "Life", "Wish", "Archive"], href: "https://space.jji.kr", host: "space.jji.kr", bg: "#d9d9d9", fg: "#000" },
];

const NUMBERS = [
  { n: 2022, label: "처음 시작한 해", plain: true },
  { n: 4, label: "지금 굴리고 있는 사이트" },
  { n: 3, label: "하는 일 — 기획, 디자인, 개발" },
  { n: 100000, label: "기획한 앱 누적 다운로드", suffix: "+" },
];

const PROCESS = [
  { step: "Plan", ko: "기획", line: "뭘 만들지보다 왜 만드는지 먼저.", keys: ["Research", "Interview", "IA", "Userflow", "Spec"] },
  { step: "Design", ko: "디자인", line: "예쁜 것보다 쓰기 편한 것.", keys: ["Concept", "Wireframe", "Prototype", "Design System", "Motion"] },
  { step: "Dev", ko: "개발", line: "빨리 뜨고, 오래 버티게.", keys: ["Frontend", "Backend", "QA", "Deploy", "Care"] },
];

const RULES = [
  "완벽해질 때까지 안 기다려요.",
  "필요 없는 건 과감히 뺍니다.",
  "보기만 좋고 불편한 건 안 만들어요.",
  "그래도 재미는 꼭 챙깁니다.",
];

const EMAIL = "hello@jji.kr";

/* ── 스타일 ───────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as const;
const LABEL: React.CSSProperties = { fontFamily: "'D2Coding', monospace", fontSize: "11pt", textTransform: "uppercase", letterSpacing: 0, lineHeight: 1.2 };
const PX = "var(--px)";

/* ── 공통 ───────────────────────────────── */
/** 줄 단위 마스크 리빌 */
function Lines({ lines, style, delay = 0, immediate, className }: { lines: ReactNode[]; style?: React.CSSProperties; delay?: number; immediate?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const on = immediate || seen;
  return (
    <div ref={ref} style={style} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden" style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
          <motion.span className="block" initial={{ y: "115%", rotate: 3 }} animate={on ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.2, ease: EASE, delay: delay + i * 0.1 }} style={{ transformOrigin: "left bottom" }}>
            {l}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

/** 섹션 라벨 줄: (02) Statement ———— 보조 */
function Tag({ no, label, aside, light }: { no: string; label: string; aside?: string; light?: boolean }) {
  return (
    <div className="flex justify-between" style={{ ...LABEL, color: light ? "#8a8a8a" : "#9a9a9a" }}>
      <span>({no}) {label}</span>
      {aside && <span>{aside}</span>}
    </div>
  );
}

/* ── 01 Hero ───────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const blur = useTransform(scrollYProgress, [0.2, 0.9], ["blur(0px)", "blur(14px)"]);
  const fade = useTransform(scrollYProgress, [0.3, 0.95], [1, 0]);

  return (
    <section ref={ref} className="relative flex flex-col justify-between" style={{ minHeight: "calc(100vh - 80px)", padding: `clamp(24px, 3vw, 56px) ${PX} 32px` }}>
      <motion.div className="flex justify-between" style={{ ...LABEL, color: "#9a9a9a" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
        <span>(About)</span>
        <span>(Since 2022)</span>
      </motion.div>

      <motion.h1
        aria-label="JJI"
        className="flex justify-center select-none"
        style={reduce ? undefined : { scale, y, filter: blur, opacity: fade, fontSize: "clamp(160px, 36vw, 720px)", fontWeight: 500, letterSpacing: "-0.09em", lineHeight: 0.8 }}
      >
        {"JJI".split("").map((c, i) => (
          <span key={i} className="inline-block overflow-hidden" style={{ paddingRight: "0.09em" }} aria-hidden>
            <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.4, ease: EASE, delay: 0.15 + i * 0.12 }}>
              {c}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <div className="flex items-end justify-between gap-8">
        <Lines immediate delay={0.7} lines={HERO_SUB}
          style={{ fontSize: "clamp(20px, 2vw, 40px)", fontWeight: 300, letterSpacing: "-0.06em", lineHeight: 1.2 }} />
        <SpinBadge />
      </div>
    </section>
  );
}

/** 빙글빙글 도는 원형 글자 + 가운데 아래 화살표 */
function SpinBadge() {
  const text = "SCROLL DOWN · KEEP GOING · ";
  return (
    <motion.div className="relative shrink-0 hidden md:block" style={{ width: "clamp(96px, 8vw, 150px)", aspectRatio: "1" }}
      initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 0.9, ease: EASE }}>
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 14, ease: "linear" }}>
        <defs><path id="jji-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text style={{ fontFamily: "'D2Coding', monospace", fontSize: 9.6, letterSpacing: 1.2 }}>
          <textPath href="#jji-circle">{text}{text}</textPath>
        </text>
      </motion.svg>
      <motion.span className="absolute inset-0 flex items-center justify-center" style={{ fontSize: "clamp(18px, 1.6vw, 28px)" }}
        animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}>↓</motion.span>
    </motion.div>
  );
}

/* ── 02 Statement (고정 + 단어 칠하기) ───────────────────────────── */
function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const color = useTransform(progress, [start, start + 1.5 / total], ["#d6d6d6", "#000000"]);
  const y = useTransform(progress, [start, start + 1.5 / total], [14, 0]);
  return <motion.span className="inline-block" style={{ color, y, marginRight: "0.26em" }}>{word}</motion.span>;
}

function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = STATEMENT.split(" ");
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section ref={ref} style={{ height: "280vh" }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center" style={{ padding: `0 ${PX}` }}>
        <Tag no="02" label="Statement" aside="(Why)" />
        <p className="mt-[clamp(28px,4vw,72px)]" style={{ fontSize: "clamp(34px, 5.2vw, 104px)", fontWeight: 500, letterSpacing: "-0.075em", lineHeight: 1.12, wordBreak: "keep-all" }}>
          {words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
        </p>
        <motion.div className="mt-[clamp(28px,4vw,72px)]" style={{ height: 2, background: "#000", scaleX: bar, transformOrigin: "left" }} />
      </div>
    </section>
  );
}

/* ── 03 Marquee (스크롤 연동 반대 방향 두 줄) ───────────────────────────── */
function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  const row = (outline: boolean) =>
    Array.from({ length: 3 }).flatMap((_, k) =>
      MARQUEE.map((w, i) => (
        <span key={`${k}-${i}`} className="inline-flex items-center" style={{ gap: "0.35em", marginRight: "0.35em" }}>
          <span style={outline ? { color: "transparent", WebkitTextStroke: "1.5px #fff" } : undefined}>{w}</span>
          <motion.span className="inline-block" style={{ fontSize: "0.5em" }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }}>✳</motion.span>
        </span>
      )),
    );
  return (
    <section ref={ref} className="overflow-hidden bg-black text-white" style={{ padding: "clamp(40px, 5vw, 96px) 0", fontSize: "clamp(64px, 10vw, 200px)", fontWeight: 500, letterSpacing: "-0.07em", lineHeight: 1 }}>
      <motion.div className="whitespace-nowrap" style={{ x: x1 }}>{row(false)}</motion.div>
      <motion.div className="whitespace-nowrap" style={{ x: x2 }}>{row(true)}</motion.div>
    </section>
  );
}

/* ── 04 Studios (고정 + 가로 스크롤) ───────────────────────────── */
function Studios() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = STUDIOS.length;
  // 스크롤 진행도에 스프링을 걸어 가로 이동이 살짝 늦게 미끄러지듯 따라옴
  const eased = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const smooth = useTransform(eased, [0.05, 0.95], ["0%", `-${((n - 1) / n) * 100}%`]);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", v => setIdx(Math.min(n - 1, Math.max(0, Math.round(((v - 0.05) / 0.9) * (n - 1))))));

  return (
    <section ref={ref} style={{ height: `${n * 110}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div style={{ padding: `96px ${PX} 20px` }}>
          <Tag no="04" label="Where" aside={`${String(idx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`} />
        </div>
        <motion.div className="flex flex-1" style={{ width: `${n * 100}vw`, x: smooth }}>
          {STUDIOS.map((s, i) => <StudioPanel key={s.name} s={s} active={i === idx} />)}
        </motion.div>
      </div>
    </section>
  );
}

function StudioPanel({ s, active }: { s: (typeof STUDIOS)[number]; active: boolean }) {
  return (
    <div className="h-full" style={{ width: "100vw", padding: `0 ${PX} ${PX}` }}>
      <a href={s.href} target="_blank" rel="noopener noreferrer"
        className="group relative h-full flex flex-col justify-between overflow-hidden"
        style={{ background: s.bg, color: s.fg, padding: "clamp(20px, 2.4vw, 48px)", border: s.bg === "#fff" ? "1px solid #000" : undefined }}>
        <div className="flex justify-between" style={LABEL}>
          <span>({s.no}) {s.sub}</span>
          <span className="flex items-center gap-1">{s.host}<span className="inline-flex transition-transform duration-500 group-hover:rotate-45"><Arrow size="0.9em" /></span></span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] items-end gap-8">
          <motion.span
            className="block"
            animate={{ y: active ? "0%" : "18%", opacity: active ? 1 : 0.25 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ fontSize: "clamp(96px, 17vw, 340px)", fontWeight: 500, letterSpacing: "-0.09em", lineHeight: 0.8 }}
          >
            {s.name}
          </motion.span>
          <div>
            <div style={{ fontSize: "clamp(17px, 1.4vw, 26px)", fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1.4, wordBreak: "keep-all" }}>
              {s.text.map((t, k) => (
                <motion.p key={k} animate={{ opacity: active ? 1 : 0, y: active ? 0 : 20 }} transition={{ duration: 0.7, ease: EASE, delay: active ? 0.15 + k * 0.08 : 0 }}
                  style={k === 0 ? { fontWeight: 500 } : undefined}>
                  {t}
                </motion.p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {s.tags.map((t, k) => (
                <motion.span key={t} animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.8 }} transition={{ duration: 0.5, delay: active ? 0.4 + k * 0.06 : 0 }}
                  style={{ ...LABEL, fontSize: 12, border: `1px solid ${s.fg}`, borderRadius: 999, padding: "6px 12px" }}>
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

/* ── 05 Numbers (카운트 업) ───────────────────────────── */
function Counter({ to, plain, suffix }: { to: number; plain?: boolean; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [v, setV] = useState(plain ? to - 30 : 0);
  useEffect(() => {
    if (!on) return;
    const c = animate(plain ? to - 30 : 0, to, { duration: 2.2, ease: EASE, onUpdate: x => setV(Math.round(x)) });
    return () => c.stop();
  }, [on, to, plain]);
  return <span ref={ref}>{plain ? v : v.toLocaleString("en-US")}{suffix}</span>;
}

function Numbers() {
  return (
    <section style={{ padding: `clamp(120px, 14vw, 280px) ${PX}` }}>
      <Tag no="05" label="Numbers" aside="(So far)" />
      <div className="grid grid-cols-1 md:grid-cols-2 mt-[clamp(32px,4vw,72px)]">
        {NUMBERS.map((x, i) => (
          <motion.div key={x.label} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.1, ease: EASE, delay: (i % 2) * 0.12 }}
            style={{ borderTop: "1px solid #000", padding: "clamp(16px, 1.6vw, 28px) 0 clamp(48px, 5vw, 96px)", paddingRight: i % 2 === 0 ? "clamp(16px, 2vw, 40px)" : 0 }}>
            <p style={{ fontSize: "clamp(72px, 10vw, 200px)", fontWeight: 300, letterSpacing: "-0.08em", lineHeight: 0.9 }}>
              <Counter to={x.n} plain={x.plain} suffix={x.suffix} />
            </p>
            <p className="mt-4" style={{ fontSize: "clamp(15px, 1.05vw, 19px)", fontWeight: 300, letterSpacing: "-0.04em", color: "#7a7a7a" }}>{x.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── 06 Process (고정 + 단어 교체) ───────────────────────────── */
function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [act, setAct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", v => setAct(Math.min(PROCESS.length - 1, Math.floor(v * PROCESS.length * 0.999))));
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const p = PROCESS[act];

  return (
    <section ref={ref} style={{ height: `${PROCESS.length * 100}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col justify-between" style={{ padding: `96px ${PX} clamp(32px, 3vw, 56px)` }}>
        <Tag no="06" label="How" aside={`${String(act + 1).padStart(2, "0")} / ${String(PROCESS.length).padStart(2, "0")}`} />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div key={p.step} className="flex items-end justify-between gap-6 flex-wrap">
              <span className="block overflow-hidden" style={{ paddingBottom: "0.04em" }}>
                <motion.span className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: EASE }}
                  style={{ fontSize: "clamp(110px, 21vw, 420px)", fontWeight: 500, letterSpacing: "-0.09em", lineHeight: 0.82 }}>
                  {p.step}
                </motion.span>
              </span>
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease: EASE }}
                style={{ minWidth: "min(100%, 320px)" }}>
                <p style={{ ...LABEL, color: "#9a9a9a" }}>{p.ko}</p>
                <p className="mt-2" style={{ fontSize: "clamp(20px, 1.9vw, 36px)", fontWeight: 500, letterSpacing: "-0.06em", lineHeight: 1.25 }}>{p.line}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: "clamp(14px, 0.95vw, 17px)", fontWeight: 300, letterSpacing: "-0.03em", color: "#7a7a7a" }}>
                  {p.keys.map((k, i) => (
                    <motion.li key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>{k}</motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <div className="flex justify-between mb-3" style={LABEL}>
            {PROCESS.map((s, i) => (
              <span key={s.step} className="transition-colors duration-500" style={{ color: i <= act ? "#000" : "#c4c4c4" }}>{s.step}</span>
            ))}
          </div>
          <div style={{ height: 2, background: "#e2e2e2" }}>
            <motion.div style={{ height: 2, background: "#000", scaleX: fill, transformOrigin: "left" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 07 Rules ───────────────────────────── */
function Rule({ text, i }: { text: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  return (
    <div ref={ref} className="group relative" style={{ padding: "clamp(22px, 2.6vw, 52px) 0" }}>
      <div className="flex items-baseline gap-[clamp(16px,3vw,64px)]">
        <motion.span initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : undefined} transition={{ delay: 0.3 }} style={{ ...LABEL, color: "#9a9a9a", minWidth: "2.5em" }}>
          {String(i + 1).padStart(2, "0")}
        </motion.span>
        <span className="block overflow-hidden" style={{ paddingBottom: "0.08em" }}>
          <motion.span className="block transition-transform duration-500 group-hover:translate-x-[0.3em]" initial={{ y: "110%" }} animate={on ? { y: "0%" } : undefined} transition={{ duration: 1.1, ease: EASE }}
            style={{ fontSize: "clamp(32px, 5vw, 100px)", fontWeight: 500, letterSpacing: "-0.075em", lineHeight: 1.05, wordBreak: "keep-all" }}>
            {text}
          </motion.span>
        </span>
      </div>
      <motion.div className="absolute left-0 right-0 bottom-0" initial={{ scaleX: 0 }} animate={on ? { scaleX: 1 } : undefined} transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
        style={{ height: 1, background: "#000", transformOrigin: "left" }} />
    </div>
  );
}

function Rules() {
  return (
    <section style={{ padding: `clamp(80px, 10vw, 200px) ${PX} clamp(120px, 14vw, 280px)` }}>
      <Tag no="07" label="Rules" aside="(Things we keep)" />
      <div className="mt-[clamp(16px,2vw,40px)]">
        {RULES.map((r, i) => <Rule key={r} text={r} i={i} />)}
      </div>
    </section>
  );
}

/* ── 08 Contact (검정 화면 + 따라오는 버튼) ───────────────────────────── */
function Contact() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const sx = useSpring(pos.x, { stiffness: 140, damping: 18 });
  const sy = useSpring(pos.y, { stiffness: 140, damping: 18 });
  useEffect(() => { sx.set(pos.x); sy.set(pos.y); }, [pos, sx, sy]);

  return (
    <section
      className="relative bg-black text-white flex flex-col justify-between overflow-hidden"
      style={{ minHeight: "100vh", padding: `clamp(48px, 5vw, 96px) ${PX}` }}
      onPointerMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35 });
      }}
      onPointerLeave={() => setPos({ x: 0, y: 0 })}
    >
      <Tag no="08" label="Contact" aside="(Say hello)" light />

      <Lines
        lines={["같이", <span key="g" style={{ color: "#5a5a5a" }}>해볼까요?</span>]}
        style={{ fontSize: "clamp(80px, 14vw, 280px)", fontWeight: 500, letterSpacing: "-0.09em", lineHeight: 0.9 }}
      />

      <motion.a
        href="https://req.jji.kr" target="_blank" rel="noopener noreferrer"
        className="absolute hidden md:flex items-center justify-center rounded-full bg-white text-black text-center"
        style={{ right: "18%", top: "38%", width: "clamp(140px, 12vw, 220px)", aspectRatio: "1", x: sx, y: sy, fontFamily: "'Pretendard', sans-serif", fontSize: "clamp(15px, 1.1vw, 20px)", fontWeight: 600, lineHeight: 1.2 }}
        whileHover={{ scale: 1.12 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        프로젝트<br />의뢰하기 ↗
      </motion.a>

      <div className="flex flex-wrap items-end justify-between gap-6" style={{ fontSize: "clamp(18px, 1.5vw, 28px)", fontWeight: 500, letterSpacing: "-0.04em" }}>
        <CopyEmail email={EMAIL} className="link-ul" />
        <a href="https://req.jji.kr" target="_blank" rel="noopener noreferrer" className="md:hidden link-ul" style={{ fontFamily: "'Pretendard', sans-serif" }}>프로젝트 의뢰하기 ↗</a>
        <span style={{ ...LABEL, color: "#8a8a8a" }}>(Seoul, Korea)</span>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageShell bottomSpace="0px">
      <Hero />
      <Statement />
      <Marquee />
      <Studios />
      <Numbers />
      <Process />
      <Rules />
      <Contact />
    </PageShell>
  );
}
