"use client";

/*
  Contact
  - "Hello": GMarketSans Light
  - 그 아래 본문: Zalando Sans, 자간 -3%
  - 가운데 축(약 52.5%) 기준: Canvas Studio·링크는 축 왼쪽(오른쪽 정렬), Product Studio는 축 오른쪽(왼쪽 정렬)
*/
import React from "react";
import PageShell from "@/components/PageShell";
import ScrollReveal from "@/components/ScrollReveal";
import CopyEmail from "@/components/CopyEmail";

type Row = { label: string; text: string; href: string };

const STUDIOS: { name: string; align: "right" | "left"; rows: Row[] }[] = [
  {
    name: "Canvas Studio",
    align: "right",
    rows: [
      { label: "Mail.", text: "ne@jji.kr", href: "mailto:ne@jji.kr" },
      { label: "Instagram.", text: "@jji_ne", href: "https://www.instagram.com/jji_ne_" },
      { label: "Behance.", text: "@", href: "#" },
      { label: "Twitter(x)", text: "@", href: "https://x.com/jji__ne" },
    ],
  },
  {
    name: "Product Studio",
    align: "left",
    rows: [
      { label: "Mail.", text: "mo@jji.kr", href: "mailto:mo@jji.kr" },
      { label: "Instagram.", text: "@jji_mo", href: "https://www.instagram.com/jji_mo_" },
      { label: "Behance.", text: "@", href: "#" },
      { label: "Twitter(x).", text: "@", href: "https://x.com/jji__mo" },
    ],
  },
];

const LINKS = [
  { label: "Project Request", href: "https://req.jji.kr" },
  { label: "Career", href: "https://career.jji.kr" },
  { label: "Space", href: "https://space.jji.kr" },
];

const BODY: React.CSSProperties = {
  fontFamily: "'Zalando Sans', 'Pretendard', sans-serif",
  fontSize: "clamp(20px, 1.9vw, 36px)",
  fontWeight: 400,
  lineHeight: 1.3,
  letterSpacing: "-0.03em",
};
const UL: React.CSSProperties = {
  letterSpacing: "inherit",
  textDecoration: "underline",
  textDecorationThickness: "1px",
  textUnderlineOffset: "0.12em",
};

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

// 축 기준 2열 (모바일: 1열 왼쪽 정렬)
const AXIS = "grid grid-cols-1 lg:grid-cols-[minmax(0,52.5fr)_minmax(0,47.5fr)]";

export default function ContactPage() {
  return (
    <PageShell>
      <div className="max-w-[1920px] mx-auto" style={{ padding: "0 var(--px)" }}>
        {/* Hello */}
        <ScrollReveal className={AXIS}>
          <div className="hidden lg:block" />
          <h1
            className="lg:pl-[4vw]"
            style={{ fontSize: "clamp(64px, 7.8vw, 150px)", fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, paddingTop: "clamp(40px, 6vw, 115px)" }}
          >
            Hello
          </h1>
        </ScrollReveal>

        <div style={{ ...BODY, marginTop: "clamp(80px, 14vw, 270px)" }}>
          {/* Contact Us */}
          <ScrollReveal className={AXIS}>
            <p className="lg:text-right">Contact Us</p>
          </ScrollReveal>

          {/* Canvas Studio (축 왼쪽) / Product Studio (축 오른쪽, 한 칸 아래) */}
          {STUDIOS.map((s, i) => (
            <ScrollReveal key={s.name} className={AXIS} delay={0.05 * (i + 1)}>
              {s.align === "left" && <div className="hidden lg:block" />}
              <div
                className={s.align === "right" ? "lg:text-right" : ""}
                style={{ marginTop: i === 0 ? "clamp(32px, 3.7vw, 70px)" : "clamp(28px, 3vw, 56px)" }}
              >
                <p>{s.name}</p>
                {s.rows.map((r) => (
                  <p key={r.label}>
                    {r.label}{" "}
                    {r.href.startsWith("mailto:") ? (
                      <CopyEmail email={r.text} className="hover:opacity-60 transition-opacity" style={UL} />
                    ) : (
                      <a href={r.href} {...ext(r.href)} className="hover:opacity-60 transition-opacity" style={UL}>{r.text}</a>
                    )}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          ))}

          {/* 외부 링크 (축 왼쪽, 오른쪽 정렬) */}
          <ScrollReveal className={AXIS} delay={0.15}>
            <div className="flex flex-col items-start lg:items-end" style={{ marginTop: "clamp(40px, 3.7vw, 70px)", lineHeight: 1.6 }}>
              {LINKS.map((l) => (
                <a key={l.label} href={l.href} {...ext(l.href)} className="hover:opacity-60 transition-opacity" style={UL}>
                  {l.label}
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageShell>
  );
}
