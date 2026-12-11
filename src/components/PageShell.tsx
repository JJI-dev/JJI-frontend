'use client';

/*
  서브 페이지 공통 틀: 헤더 + 본문 + 서브 푸터(reveal) + 햄버거 메뉴
  - 본문은 z-index 1 흰 배경 → 스크롤하면 위로 걷히며 푸터가 드러남
*/
import { useEffect, useState, type ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HamburgerMenu from '@/components/HamburgerMenu';

export default function PageShell({
  children,
  bottomSpace = 'clamp(80px, 10vw, 200px)',
  topSpace = 80, // 고정 헤더 높이만큼 — 상단까지 꽉 차는 화면(블로그 상세 커버 등)은 0
}: { children: ReactNode; bottomSpace?: string; topSpace?: number | string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <div className="bg-white text-black relative overflow-x-clip" style={{ minHeight: '100vh' }}>
      <Header onMenuToggle={() => setMenuOpen(p => !p)} isMenuOpen={menuOpen} />

      <div className="relative z-[1] bg-white" style={{ paddingTop: topSpace, paddingBottom: bottomSpace, minHeight: '100vh' }}>
        {children}
      </div>

      <Footer variant="sub" />

      <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
