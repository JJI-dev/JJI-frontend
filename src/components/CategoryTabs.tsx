'use client';

/*
  목록 페이지 상단 (Workroom · Blog 공통) — 모던 · 심플

    Workroom (12)                                    (INDEX)
    ──────────────────────────────────────────────────────── (화면 끝까지)
    STUDIO  ● All³  NE²  MO¹            CATEGORY  ● All  Branding  Web …

  - PageHeading: 큰 제목(GMarketSans Light) + 개수, 아래 구분선, 필터 줄(children)
  - FilterGroup: 작은 라벨(D2Coding) + 텍스트 탭
      선택 = 검정 + 앞에 작은 점(선택이 바뀌면 점이 미끄러지듯 이동), 나머지 = 연회색 → hover 검정
      탭 옆 작은 숫자 = 개수
*/
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const MONO = "'D2Coding', monospace";
const EASE = [0.22, 1, 0.36, 1] as const;

export function PageHeading({ title, count, children }: { title: string; count?: number; children?: ReactNode }) {
  return (
    <div>
      <div className="max-w-[1920px] mx-auto flex items-end justify-between gap-6" style={{ padding: 'clamp(40px, 5vw, 100px) var(--px) clamp(14px, 1.2vw, 22px)' }}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ fontSize: 'clamp(48px, 6.4vw, 128px)', fontWeight: 300, letterSpacing: '-0.07em', lineHeight: 0.9 }}
        >
          {title}
          {count !== undefined && (
            <sup style={{ fontFamily: MONO, fontSize: '11pt', fontWeight: 400, letterSpacing: 0, verticalAlign: 'top', marginLeft: '0.6em', position: 'relative', top: '0.3em' }}>
              ({count})
            </sup>
          )}
        </motion.h1>
        <span className="hidden md:inline" style={{ fontFamily: MONO, fontSize: '11pt', textTransform: 'uppercase', color: '#9a9a9a', paddingBottom: '0.2em' }}>
          (Index)
        </span>
      </div>

      {/* 화면 끝까지 이어지는 구분선 — 왼쪽에서 그려짐 */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        style={{ height: 1, background: '#000', transformOrigin: 'left' }}
      />

      {children && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="max-w-[1920px] mx-auto"
          style={{ padding: 'clamp(14px, 1.2vw, 22px) var(--px) clamp(28px, 3vw, 56px)' }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

type Tab<T extends string> = { value: T; label: string; count?: number };

export function FilterGroup<T extends string>({
  id, label, tabs, active, onChange,
}: { id: string; label: string; tabs: Tab<T>[]; active: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap items-baseline" style={{ columnGap: 'clamp(16px, 1.6vw, 28px)', rowGap: 8 }}>
      <span style={{ fontFamily: MONO, fontSize: '11pt', textTransform: 'uppercase', color: '#9a9a9a', minWidth: '6em' }}>{label}</span>
      {tabs.map(t => {
        const on = t.value === active;
        return (
          <button
            key={t.value}
            type="button"
            onClick={() => onChange(t.value)}
            aria-pressed={on}
            className={`relative cursor-pointer transition-colors duration-300 ${on ? 'text-black' : 'text-[#b4b4b4] hover:text-black'}`}
            style={{ fontSize: 'clamp(15px, 1vw, 19px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1.2, paddingLeft: 13 }}
          >
            {on && (
              <motion.span
                layoutId={`filter-dot-${id}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                aria-hidden
                className="absolute rounded-full bg-black"
                style={{ left: 0, top: '50%', width: 6, height: 6, marginTop: -3 }}
              />
            )}
            {t.label}
            {t.count !== undefined && (
              <sup style={{ fontFamily: MONO, fontSize: 10, fontWeight: 400, letterSpacing: 0, marginLeft: 3 }}>{t.count}</sup>
            )}
          </button>
        );
      })}
    </div>
  );
}
