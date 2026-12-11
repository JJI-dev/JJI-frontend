'use client';

/*
  이메일 — 누르면 클립보드에 복사되고 옆에 작게 Copied! 표시 (메일 앱으로 이동하지 않음)
  - Copied! 는 absolute → 나타나도 줄 정렬(오른쪽 정렬 등)이 흔들리지 않음
*/
import React, { useRef, useState } from 'react';

/* 클립보드 API가 막힌 환경(권한·http 등)에서는 textarea + execCommand 로 복사 */
async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* 아래 방법으로 */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

export default function CopyEmail({ email, className, style }: { email: string; className?: string; style?: React.CSSProperties }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  const copy = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // 메일 앱 열지 않고 복사만
    if (!(await copyText(email))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <a href={`mailto:${email}`} onClick={copy} className={className} style={style} aria-label={`${email} 복사`}>{email}</a>
      <span
        aria-live="polite"
        style={{
          position: 'absolute', left: '100%', bottom: '0.3em', marginLeft: 10, whiteSpace: 'nowrap',
          fontFamily: "'D2Coding', monospace", fontSize: 'clamp(11px, 0.7vw, 14px)', letterSpacing: 0, lineHeight: 1,
          color: '#8f8f8f', pointerEvents: 'none',
          opacity: copied ? 1 : 0, transform: copied ? 'none' : 'translateY(4px)',
          transition: 'opacity .25s, transform .3s',
        }}
      >
        {copied ? 'Copied!' : ''}
      </span>
    </span>
  );
}
