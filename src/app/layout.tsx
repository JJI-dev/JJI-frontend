import type { Metadata } from 'next';
import '@jji/ui/styles.css'; // 공통 컴포넌트(TopButton, 블로그 상세 PostDetail) 스타일
import './globals.css';
import CursorAnimation from '@/components/CursorAnimation';
import LoadingScreen from '@/components/LoadingScreen';
import { TopButton } from '@jji/ui';

export const metadata: Metadata = {
  metadataBase: new URL('https://jji.kr'),
  title: 'Hub | JJI',
  description: 'Creative Studio - Design & Development',
  alternates: {
    canonical: 'https://jji.kr',
  },
  openGraph: {
    title: 'Hub | JJI',
    description: 'Creative Studio - Design & Development',
    url: 'https://jji.kr',
    siteName: 'JJI',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/icon.svg',
        width: 1200,
        height: 630,
        alt: 'JJI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hub | JJI',
    description: 'Creative Studio - Design & Development',
    images: ['/icon.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Panchang:wght@700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
        {/* 푸터: Zalando Sans / 작은 라벨: D2Coding (영문 서브셋) */}
        <link href="https://fonts.googleapis.com/css2?family=Zalando+Sans:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/wan2land/d2coding/d2coding-subset.css" />
      </head>
      <body style={{ letterSpacing: '-0.04em' }}>
        <CursorAnimation />
        <LoadingScreen />
        {children}
        <TopButton />
      </body>
    </html>
  );
}
