'use client';

/*
  목록 아이템 등장 애니메이션 (Workroom · Blog 카드)
  - 참고: studio-jt.co.kr/work — 카드가 아래에서 천천히 떠오르며 나타나고,
    안쪽 이미지는 살짝 확대된 상태에서 제자리로 돌아옴
  - ItemReveal: 카드 전체 (위로 떠오름 + 페이드)
  - ItemRevealMedia: 이미지 영역 (확대 → 원래 크기), 부모에 overflow-hidden 필요
*/
import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const; // easeOutExpo 계열: 빠르게 시작해 아주 부드럽게 멈춤

export function ItemReveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.4, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ItemRevealMedia({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ scale: 1.12 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1.8, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
