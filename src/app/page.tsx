'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HamburgerMenu from '@/components/HamburgerMenu';
import { MenuGroup, ExtraLinks, JJI_LINKS, NE_GROUP, MO_GROUP } from '@/components/SiteNav';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <div className="bg-white relative overflow-x-clip" style={{ minHeight: '100vh' }}>
      <Header onMenuToggle={() => setMenuOpen(p => !p)} isMenuOpen={menuOpen} />

      {/* 본문: 푸터 위를 덮고 올라가도록 z-index + 흰 배경 (푸터 reveal 효과) */}
      <div className="relative z-[1] bg-white">
        <main
          className="max-w-[1920px] mx-auto"
          style={{ paddingTop: 80, paddingLeft: 'var(--px)', paddingRight: 'var(--px)', paddingBottom: 'clamp(80px, 12vw, 230px)' }}
        >
          {/*
            데스크탑(lg~): 2컬럼 (왼쪽 68 : 오른쪽 32) — 가운데 축 기준
              1행: (빈칸)                 | JJI
              2행: NE (오른쪽 정렬)       | MO
              3행: 외부 링크 (오른쪽 정렬) | (빈칸)
            모바일: 1컬럼 세로 쌓기 (왼쪽 정렬)
          */}
          <div
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] lg:gap-x-[clamp(24px,2.7vw,52px)]"
            style={{ rowGap: 'clamp(48px, 4.7vw, 90px)', paddingTop: 'clamp(40px, 6vw, 115px)' }}
          >
            <div className="hidden lg:block" />
            <MenuGroup label="JJI" items={JJI_LINKS} align="left" delay={0.05} />

            <MenuGroup {...NE_GROUP} align="right" delay={0.12} />
            <MenuGroup {...MO_GROUP} align="left" delay={0.19} />

            <ExtraLinks delay={0.26} />
          </div>
        </main>
      </div>

      <Footer variant="main" />

      <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
