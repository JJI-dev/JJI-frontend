'use client';

/*
  푸터
  - variant="main": 메인 페이지 전용 (Route / Main hub)
  - variant="sub" : 그 외 모든 페이지 (상단에 사이트 메뉴 + Pages / Creative Studio)

  스크롤 효과 (curtain reveal, 참고: esrbespoke.au/contact):
  - 푸터는 완성된 상태로 화면 맨 아래에 고정(sticky)되어 있고, 본문(z-index 1, 흰 배경)이
    커튼처럼 위로 걷히면서 그 밑의 푸터가 드러남. 푸터 자체는 움직이지 않음
  - 그래서 푸터가 화면 높이 안에 들어오도록 글자 크기를 vh 기준으로 제한
    (그래도 화면보다 크면 — 모바일 등 — 위쪽이 가려지므로 sticky 해제 → 일반 스크롤)
  - 사용하는 쪽: 본문을 `relative z-[1] bg-white` 로 감싸고, 그 바로 다음에 <Footer /> 배치
*/
import React, { useState, useEffect, useRef } from 'react';
import { MenuGroup, ExtraLinks, JJI_LINKS, NE_GROUP, MO_GROUP } from '@/components/SiteNav';
import CopyEmail from "@/components/CopyEmail";

/* 푸터 폰트: Zalando Sans (layout.tsx에서 로드), 자간 -3% */
const FOOTER_FONT = "'Zalando Sans', 'Pretendard', sans-serif";

const TEXT: React.CSSProperties = {
  fontSize: 'clamp(15px, 1.25vw, 24px)',
  fontWeight: 300,
  lineHeight: 1.45,
};

const UNDERLINE: React.CSSProperties = {
  textDecoration: 'underline',
  textUnderlineOffset: '0.15em',
  textDecorationThickness: '1px',
};

const SITES = [
  { name: 'JJI', href: 'https://jji.kr', current: true },
  { name: 'NE', href: 'https://ne.jji.kr' },
  { name: 'MO', href: 'https://mo.jji.kr' },
  { name: 'CAREER', href: 'https://career.jji.kr' },
  { name: 'SPACE', href: 'https://space.jji.kr' },
];

const KoreanTime = () => {
  const [currentTime, setCurrentTime] = useState('00 : 00 : 00');

  useEffect(() => {
    const update = () => {
      const t = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setCurrentTime(t.replace(/:/g, ' : '));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{currentTime}</span>;
};

/* 큰 JJI-HUB 로고 — 글자를 가로 전체에 균등 배치 */
const BigTitle = () => (
  <div
    aria-label="JJI-HUB"
    className="flex justify-between items-end select-none"
    style={{
      fontSize: 'clamp(56px, min(17vw, 24vh), 360px)', // 화면 높이 안에 들어오도록 vh로도 제한
      fontWeight: 200, // Zalando Sans 최소 굵기
      lineHeight: 0.8,
      letterSpacing: 0,
      padding: '0 clamp(8px, 3.5vw, 72px)',
    }}
  >
    {'JJI-HUB'.split('').map((ch, i) => (
      <span key={i} aria-hidden>{ch}</span>
    ))}
  </div>
);

/* 서브 페이지 푸터 상단: 사이트 메뉴 (화면 높이 안에 들어오도록 vh로도 제한) */
const NAV_SIZE = 'clamp(1.5rem, min(2.9vw, 4.4vh), 3.5rem)';
const EXTRA_SIZE = 'clamp(1rem, min(1.45vw, 2.4vh), 1.75rem)';
const FooterNav = () => (
  <div
    className="w-full max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-12 lg:gap-x-[clamp(24px,2.6vw,52px)]"
    // 위 여백: 고정 헤더(80px) + 여유 → 푸터 전체가 보일 때 화면 위쪽에 딱 붙지 않게
    style={{ padding: 'calc(80px + clamp(16px, 3vh, 56px)) var(--px) clamp(32px, 6vh, 120px)', fontFamily: 'var(--font)' }}
  >
    {/* 왼쪽 절반: JJI(왼쪽) ··· NE(가운데 축에 오른쪽 정렬) */}
    <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:items-start">
      {/* NE의 설명 한 줄만큼 내려서 큰 메뉴 첫 줄 높이를 맞춤 */}
      <div className="lg:pt-[16px]">
        <MenuGroup label="JJI" items={JJI_LINKS} align="left" reveal={false} size={NAV_SIZE} />
      </div>
      <MenuGroup {...NE_GROUP} align="right" reveal={false} size={NAV_SIZE} />
    </div>
    {/* 오른쪽 절반: MO(가운데 축에 왼쪽 정렬) ··· 외부 링크 */}
    <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:items-start lg:pr-[clamp(0px,6.5vw,125px)]">
      <MenuGroup {...MO_GROUP} align="left" reveal={false} size={NAV_SIZE} />
      <div className="lg:pt-[10px]">
        <ExtraLinks reveal={false} size={EXTRA_SIZE} />
      </div>
    </div>
  </div>
);

/* 푸터 높이가 화면 안에 들어오는지 (curtain reveal 가능 여부) */
function useFitsViewport(ref: React.RefObject<HTMLElement | null>) {
  const [fits, setFits] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setFits(el.offsetHeight <= window.innerHeight);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener('resize', check);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', check);
    };
  }, [ref]);
  return fits;
}

export default function Footer({ variant = 'sub' }: { variant?: 'main' | 'sub' }) {
  const isMain = variant === 'main';
  const ref = useRef<HTMLElement>(null);
  const fits = useFitsViewport(ref);

  return (
    <footer
      ref={ref}
      style={{
        position: fits ? 'sticky' : 'relative',
        bottom: 0,
        zIndex: 0,
        background: '#fff',
        // 서브 푸터는 화면 전체 높이 → 페이지 끝에서 위쪽 본문 여백 없이 푸터만 꽉 차게 보임
        //   (남는 공간은 메뉴와 구분선 사이에 들어감)
        ...(isMain ? {} : { minHeight: '100vh', display: 'flex', flexDirection: 'column' as const }),
        fontFamily: FOOTER_FONT,
        letterSpacing: '-0.03em',
      }}
    >
      {!isMain && <FooterNav />}
      {!isMain && <div style={{ flex: 1 }} />}

      {/* 구분선: 메인은 화면 끝까지, 서브는 좌우 여백 안쪽 */}
      {isMain ? (
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.55)' }} />
      ) : (
        <div className="w-full max-w-[1920px] mx-auto" style={{ padding: '0 var(--px)' }}>
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.55)' }} />
        </div>
      )}

      <div
        className="w-full max-w-[1920px] mx-auto"
        style={{
          // 아래 여백은 Top 버튼(@jji/ui TopButton) 위치와 짝 — 한쪽을 바꾸면 같이 조정
          padding: 'clamp(24px, 2.6vw, 50px) calc(var(--px) + clamp(0px, 3.2vw, 62px)) clamp(28px, 4vw, 80px)',
        }}
      >
        {/* 1행: Korea 시계 / Route(Pages) */}
        <div className="flex flex-col gap-2 md:flex-row md:justify-between md:items-baseline" style={TEXT}>
          <p>
            Korea:<span style={{ marginLeft: '0.6em' }}><KoreanTime /></span>
          </p>
          <p>
            {isMain ? 'Route:' : 'Pages:'}{' '}
            {SITES.map((s, i) => (
              <React.Fragment key={s.name}>
                <a
                  href={s.href}
                  {...(s.current ? { 'aria-current': 'page' as const } : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="hover:opacity-60 transition-opacity"
                  style={s.current ? { color: '#000', ...UNDERLINE } : { color: '#c4c4c4' }}
                >
                  {s.name}
                </a>
                {i < SITES.length - 1 && <span style={{ color: '#c4c4c4' }}>, </span>}
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* 2행: JJI-HUB */}
        <div style={{ margin: 'clamp(24px, min(4vw, 5vh), 80px) 0 clamp(24px, min(3.6vw, 4.5vh), 70px)' }}>
          <BigTitle />
        </div>

        {/* 3행: 하단 정보 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:items-start" style={TEXT}>
          <div>
            <p>{isMain ? 'Main hub' : 'Creative Studio'}</p>
            <CopyEmail email="hello@jji.kr" className="hover:opacity-60 transition-opacity" style={UNDERLINE} />
          </div>
          {/* 가운데 칸 (Privacy·Cookie Policy 자리 — 현재 비움) */}
          <div />
          <div className="md:text-right">
            <p>(2026-Now)</p>
            <p>© 2026 JJI. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
