'use client';

/*
  사이트 메뉴(JJI / NE / MO / 외부 링크) 공통 데이터·컴포넌트
  - 메인 페이지 본문, 서브 페이지 푸터에서 함께 사용
*/
import React from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export type NavItem = { label: string; href: string };

export const JJI_LINKS: NavItem[] = [
  { label: 'ABOUT', href: '/about' },
  { label: 'WORKROOM', href: '/workroom' },
  { label: 'BLOG', href: '/blog' },
  { label: 'CONTACT', href: '/contact' },
];

export const NE_LINKS: NavItem[] = [
  { label: 'About', href: 'https://ne.jji.kr/about' },
  { label: 'Work', href: 'https://ne.jji.kr/work' },
  { label: 'Rkgk', href: 'https://ne.jji.kr/rkgk' },
  { label: 'Blog', href: 'https://ne.jji.kr/blog' },
  { label: 'Contact', href: 'https://ne.jji.kr/contact' },
];

export const MO_LINKS: NavItem[] = [
  { label: 'About', href: 'https://mo.jji.kr/about' },
  { label: 'Work', href: 'https://mo.jji.kr/work' },
  { label: 'Blog', href: 'https://mo.jji.kr/blog' },
  { label: 'Contact', href: 'https://mo.jji.kr/contact' },
];

export const EXTRA_LINKS: NavItem[] = [
  { label: 'PROJECT REQUEST', href: 'https://req.jji.kr' },
  { label: 'CAREER', href: 'https://career.jji.kr' },
  { label: 'SPACE', href: 'https://space.jji.kr' },
];

export const NE_GROUP = {
  label: 'NE: Canvas Studio',
  labelHref: 'https://ne.jji.kr',
  desc: '3D Illustration Graphics Video Design',
  items: NE_LINKS,
};
export const MO_GROUP = {
  label: 'MO: Product Studio',
  labelHref: 'https://mo.jji.kr',
  desc: 'Branding UIUX Design Development',
  items: MO_LINKS,
};

/* ── 스타일 토큰 (본문 폰트 GMarketSans = body 기본, 라벨만 D2Coding) ── */
// 큰 메뉴 (Medium, 자간 -9%)
const BIG: React.CSSProperties = {
  fontSize: 'clamp(2.25rem, 2.9vw, 3.5rem)',
  fontWeight: 500,
  lineHeight: 0.98,
  letterSpacing: '-0.09em',
};
// 작은 검정 라벨 (D2Coding 11pt)
const LABEL: React.CSSProperties = {
  fontFamily: "'D2Coding', monospace",
  fontSize: '11pt',
  lineHeight: 1.2,
  letterSpacing: 0,
  textTransform: 'uppercase',
};
// 라벨 아래 회색 설명 (Light)
const DESC: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 300,
  color: '#9a9a9a',
  lineHeight: 1.3,
  letterSpacing: '-0.02em',
  wordSpacing: '0.2em',
};
// 외부 링크 (Medium, 자간 -9%)
const EXTRA: React.CSSProperties = {
  fontSize: 'clamp(1.125rem, 1.45vw, 1.75rem)',
  fontWeight: 500,
  lineHeight: 1.45,
  letterSpacing: '-0.09em',
};

const isRoute = (href: string) => href.startsWith('/');
const isExternal = (href: string) => href.startsWith('http');

// 외부 링크(새 탭) 아이콘 — 밑줄이 붙지 않도록 inline-block
export const Arrow = ({ size = '0.55em' }: { size?: string }) => (
  <span aria-hidden className="inline-block align-top" style={{ width: size, height: size, marginLeft: '0.2em' }}>
    <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%">
      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" />
    </svg>
  </span>
);

function NavLink({ item, style, children }: { item: NavItem; style: React.CSSProperties; children?: React.ReactNode }) {
  const cls = 'link-ul hover:opacity-60 transition-opacity cursor-pointer';
  if (isRoute(item.href)) {
    return <Link href={item.href} className={cls} style={style}>{item.label}{children}</Link>;
  }
  const ext = isExternal(item.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return <a href={item.href} className={cls} style={style} {...ext}>{item.label}{children}</a>;
}

const Reveal = ({ on, delay, children }: { on: boolean; delay: number; children: React.ReactNode }) =>
  on ? <ScrollReveal delay={delay}>{children}</ScrollReveal> : <>{children}</>;

/* 라벨 + 설명 + 큰 메뉴 묶음. align: 데스크탑 정렬 방향 (모바일은 항상 왼쪽) */
export function MenuGroup({
  label, labelHref, desc, items, align, delay = 0, reveal = true, size,
}: {
  label: string; labelHref?: string; desc?: string; items: NavItem[];
  align: 'left' | 'right'; delay?: number; reveal?: boolean;
  /** 큰 메뉴 글자 크기 변경 (기본: BIG.fontSize) */
  size?: string;
}) {
  const r = align === 'right';
  return (
    <Reveal on={reveal} delay={delay}>
      <div className={`flex flex-col items-start ${r ? 'lg:items-end lg:text-right' : ''}`}>
        {labelHref ? (
          <a href={labelHref} target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" style={LABEL}>
            {label}<Arrow size="0.85em" />
          </a>
        ) : (
          <span style={LABEL}>{label}</span>
        )}
        {desc && <p style={DESC}>{desc}</p>}
        <div className={`flex flex-col items-start ${r ? 'lg:items-end' : ''}`} style={{ marginTop: 6 }}>
          {items.map(item => <NavLink key={item.label} item={item} style={size ? { ...BIG, fontSize: size } : BIG} />)}
        </div>
      </div>
    </Reveal>
  );
}

/* PROJECT REQUEST / CAREER / SPACE */
export function ExtraLinks({ delay = 0, reveal = true, size }: { delay?: number; reveal?: boolean; size?: string }) {
  return (
    <Reveal on={reveal} delay={delay}>
      <div className="flex flex-col items-start lg:items-end">
        {EXTRA_LINKS.map(item => (
          <NavLink key={item.label} item={item} style={size ? { ...EXTRA, fontSize: size } : EXTRA}>
            <Arrow />
          </NavLink>
        ))}
      </div>
    </Reveal>
  );
}
