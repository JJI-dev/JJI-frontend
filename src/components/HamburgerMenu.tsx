'use client';

/*
  햄버거 메뉴 (전체 화면)
  - 왼쪽: 페이지 메뉴 (GMarketSans, 자간 -6%) — 현재 페이지는 밑줄
  - 왼쪽 아래: 프로젝트 의뢰 (Pretendard)
  - 오른쪽: 사이트 링크 (Zalando Sans, 자간 -3%) — ne·mo 옆에 인스타그램·X 아이콘
  - 화면 높이 기준(vh)으로 크기가 줄어 스크롤 없이 한 화면에 들어감
  - 열릴 때: 배경이 부드럽게 페이드 → 텍스트가 한 줄씩 아래에서 올라오며 순서대로 등장 (참고: does.kr)
    닫힐 때: 지연 없이 함께 사라짐
*/
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'WORKROOM', href: '/workroom' },
  { label: 'BLOG', href: '/blog' },
  { label: 'CONTACT', href: '/contact' },
];

const sites = [
  { label: 'Canvas', name: 'ne.jji.kr', href: 'https://ne.jji.kr', instagram: 'https://www.instagram.com/jji_ne_', x: 'https://x.com/jji__ne' },
  { label: 'Product', name: 'mo.jji.kr', href: 'https://mo.jji.kr', instagram: 'https://www.instagram.com/jji_mo_', x: 'https://x.com/jji__mo' },
  { label: 'Alone', name: 'space.jji.kr', href: 'https://space.jji.kr' },
  { label: 'Etc.', name: 'career.jji.kr', href: 'https://career.jji.kr' },
];

const MENU_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font)', // GMarketSans
  fontSize: 'clamp(2.25rem, min(4.1vw, 7.6vh), 5rem)',
  fontWeight: 500,
  lineHeight: 1.08,
  letterSpacing: '-0.06em',
};

const SITE_FONT = "'Zalando Sans', 'Pretendard', sans-serif";

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'; // 빠르게 시작해 부드럽게 멈춤

/* 한 줄씩 등장: 바깥(마스크)은 넘치는 부분을 가리고, 안쪽이 아래(110%)에서 제자리로 올라옴 */
const Line = ({ open, index, children, className = '' }: { open: boolean; index: number; children: React.ReactNode; className?: string }) => (
  <div
    className={`overflow-hidden ${className}`}
    // 밑줄·글자 아래(g, j 등)가 마스크에 잘리지 않도록 아래 여백을 주고 그만큼 당김
    style={{ paddingBottom: '0.14em', marginBottom: '-0.14em' }}
  >
    <div
      style={{
        transform: open ? 'translateY(0)' : 'translateY(110%)',
        opacity: open ? 1 : 0,
        transition: open
          ? `transform 1s ${EASE} ${0.18 + index * 0.06}s, opacity 0.8s ${EASE} ${0.18 + index * 0.06}s`
          : 'transform 0.35s ease, opacity 0.25s ease',
      }}
    >
      {children}
    </div>
  </div>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 34 34" fill="none" width="100%" height="100%" aria-hidden>
    <path d="M17 3.06133C21.5422 3.06133 22.0801 3.08125 23.8664 3.16094C25.5266 3.23398 26.423 3.51289 27.0207 3.74531C27.8109 4.05078 28.382 4.42266 28.973 5.01367C29.5707 5.61133 29.9359 6.17578 30.2414 6.96602C30.4738 7.56367 30.7527 8.4668 30.8258 10.1203C30.9055 11.9133 30.9254 12.4512 30.9254 16.9867C30.9254 21.5289 30.9055 22.0668 30.8258 23.8531C30.7527 25.5133 30.4738 26.4098 30.2414 27.0074C29.9359 27.7977 29.5641 28.3687 28.973 28.9598C28.3754 29.5574 27.8109 29.9227 27.0207 30.2281C26.423 30.4605 25.5199 30.7395 23.8664 30.8125C22.0734 30.8922 21.5355 30.9121 17 30.9121C12.4578 30.9121 11.9199 30.8922 10.1336 30.8125C8.47344 30.7395 7.57695 30.4605 6.9793 30.2281C6.18906 29.9227 5.61797 29.5508 5.02695 28.9598C4.4293 28.3621 4.06406 27.7977 3.75859 27.0074C3.52617 26.4098 3.24727 25.5066 3.17422 23.8531C3.09453 22.0602 3.07461 21.5223 3.07461 16.9867C3.07461 12.4445 3.09453 11.9066 3.17422 10.1203C3.24727 8.46016 3.52617 7.56367 3.75859 6.96602C4.06406 6.17578 4.43594 5.60469 5.02695 5.01367C5.62461 4.41602 6.18906 4.05078 6.9793 3.74531C7.57695 3.51289 8.48008 3.23398 10.1336 3.16094C11.9199 3.08125 12.4578 3.06133 17 3.06133ZM17 0C12.3848 0 11.807 0.0199219 9.99414 0.0996094C8.18789 0.179297 6.94609 0.471484 5.87031 0.889844C4.74805 1.32812 3.79844 1.90586 2.85547 2.85547C1.90586 3.79844 1.32812 4.74805 0.889844 5.86367C0.471484 6.94609 0.179297 8.18125 0.0996094 9.9875C0.0199219 11.807 0 12.3848 0 17C0 21.6152 0.0199219 22.193 0.0996094 24.0059C0.179297 25.8121 0.471484 27.0539 0.889844 28.1297C1.32812 29.252 1.90586 30.2016 2.85547 31.1445C3.79844 32.0875 4.74805 32.6719 5.86367 33.1035C6.94609 33.5219 8.18125 33.8141 9.9875 33.8937C11.8004 33.9734 12.3781 33.9934 16.9934 33.9934C21.6086 33.9934 22.1863 33.9734 23.9992 33.8937C25.8055 33.8141 27.0473 33.5219 28.123 33.1035C29.2387 32.6719 30.1883 32.0875 31.1313 31.1445C32.0742 30.2016 32.6586 29.252 33.0902 28.1363C33.5086 27.0539 33.8008 25.8188 33.8805 24.0125C33.9602 22.1996 33.9801 21.6219 33.9801 17.0066C33.9801 12.3914 33.9602 11.8137 33.8805 10.0008C33.8008 8.19453 33.5086 6.95273 33.0902 5.87695C32.6719 4.74805 32.0941 3.79844 31.1445 2.85547C30.2016 1.9125 29.252 1.32812 28.1363 0.896484C27.0539 0.478125 25.8188 0.185938 24.0125 0.10625C22.193 0.0199219 21.6152 0 17 0Z" fill="currentColor" />
    <path d="M16.998 8.26758C12.177 8.26758 8.26562 12.1789 8.26562 17C8.26562 21.8211 12.177 25.7324 16.998 25.7324C21.8191 25.7324 25.7305 21.8211 25.7305 17C25.7305 12.1789 21.8191 8.26758 16.998 8.26758ZM16.998 22.6645C13.8703 22.6645 11.3336 20.1277 11.3336 17C11.3336 13.8723 13.8703 11.3355 16.998 11.3355C20.1258 11.3355 22.6625 13.8723 22.6625 17C22.6625 20.1277 20.1258 22.6645 16.998 22.6645Z" fill="currentColor" />
    <path d="M28.1164 7.92246C28.1164 9.05137 27.2 9.96114 26.0777 9.96114C24.9488 9.96114 24.0391 9.04473 24.0391 7.92246C24.0391 6.79356 24.9555 5.88379 26.0777 5.88379C27.2 5.88379 28.1164 6.8002 28.1164 7.92246Z" fill="currentColor" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 34 34" fill="none" width="100%" height="100%" aria-hidden>
    <path d="M25.9635 2.69727H30.7426L20.3017 14.6305L32.5846 30.8691H22.9672L15.4345 21.0205L6.81539 30.8691H2.03341L13.201 18.1051L1.41797 2.69727H11.2795L18.0884 11.6992L25.9635 2.69727ZM24.2862 28.0085H26.9344L9.84061 5.40754H6.99887L24.2862 28.0085Z" fill="currentColor" />
  </svg>
);

const SocialIcon = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="menu-item inline-block"
    style={{ width: '0.85em', height: '0.85em' }}
  >
    {children}
  </a>
);

export default function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps) {
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  return (
    <div
      // z-index 50 (Header는 100이므로 메뉴 위에 헤더의 Close 버튼이 뜹니다)
      className="fixed inset-0 bg-white"
      aria-hidden={!isOpen}
      style={{
        zIndex: 50,
        overflow: 'hidden',
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        pointerEvents: isOpen ? 'auto' : 'none',
        // 열릴 때 천천히 페이드인, 닫힐 때는 글자가 먼저 사라진 뒤 배경이 걷힘
        transition: isOpen
          ? `opacity 0.6s ${EASE}, visibility 0s`
          : `opacity 0.5s ease 0.15s, visibility 0s linear 0.65s`,
      }}
    >
      <div
        className="h-full flex flex-col md:flex-row"
        style={{ padding: 'max(96px, 26vh) var(--px) 0 clamp(24px, 11vw, 220px)', gap: 'clamp(32px, 6vh, 64px)' }}
      >
        {/* 왼쪽: 페이지 메뉴 + 프로젝트 의뢰 */}
        <div className="flex flex-col md:w-[48vw] md:shrink-0" style={{ minHeight: 0 }}>
          <nav className="flex flex-col items-start">
            {menuItems.map((item, i) => (
              <Line key={item.label} open={isOpen} index={i}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`menu-item ${isCurrent(item.href) ? 'link-ul' : ''}`}
                  style={MENU_STYLE}
                >
                  {item.label}
                </Link>
              </Line>
            ))}
          </nav>

          {/* 프로젝트 의뢰 (Pretendard) — 데스크탑은 화면 아래쪽에 위치 */}
          <div className="self-start md:absolute md:bottom-[18vh]" style={{ marginTop: 'clamp(24px, 5vh, 48px)' }}>
          <Line open={isOpen} index={menuItems.length + sites.length}>
          <a
            href="https://req.jji.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: 'clamp(1.25rem, min(1.9vw, 3.6vh), 2.25rem)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
            }}
          >
            프로젝트 의뢰
          </a>
          </Line>
          </div>
        </div>

        {/* 오른쪽: 사이트 링크 (Zalando Sans, 자간 -3%) */}
        <div className="flex flex-col" style={{ fontFamily: SITE_FONT, letterSpacing: '-0.03em', rowGap: 'clamp(8px, 1.6vh, 16px)', marginTop: 'calc(-1 * clamp(0px, 3.6vh, 28px))' }}>
          {sites.map((s, i) => (
            <Line key={s.name} open={isOpen} index={2 + i}>
              <p style={{ fontSize: 'clamp(13px, min(1.2vw, 2.2vh), 18px)', fontWeight: 300, color: '#999', lineHeight: 1.3 }}>{s.label}</p>
              <div className="flex items-center" style={{ fontSize: 'clamp(1.25rem, min(1.95vw, 3.7vh), 2.4rem)', columnGap: '0.6em', lineHeight: 1.2 }}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="menu-item" style={{ fontWeight: 500, letterSpacing: 'inherit' }}>
                  {s.name}
                </a>
                {(s.instagram || s.x) && (
                  <span className="inline-flex items-center" style={{ columnGap: '0.25em' }}>
                    {s.instagram && <SocialIcon href={s.instagram} label={`${s.name} Instagram`}><InstagramIcon /></SocialIcon>}
                    {s.x && <SocialIcon href={s.x} label={`${s.name} X`}><XIcon /></SocialIcon>}
                  </span>
                )}
              </div>
            </Line>
          ))}
        </div>
      </div>

      <style jsx>{`
        :global(.menu-item) { transition: opacity 0.2s; }
        :global(.menu-item:hover) { opacity: 0.6; }
      `}</style>
    </div>
  );
}
