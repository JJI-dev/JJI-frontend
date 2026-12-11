/*
  ne·mo 작업 목록 가져오기 (서버 전용)
  - 각 사이트의 /works.json (형식: @jji/ui WorkFeed)
  - 1시간마다 새로 가져옴 (그 사이엔 마지막 결과 사용)
  - 가져오기 실패 시 src/data/portfolio.ts 의 해당 타입 항목으로 대체
  로컬 테스트: .env.local 에 NE_WORKS_FEED_URL=http://localhost:3000/works.json
                           MO_WORKS_FEED_URL=http://127.0.0.1:3004/works.json
*/
import type { WorkFeed } from '@jji/ui'
import { portfolioProjects, type PortfolioType } from '@/data/portfolio'

export type PortfolioListItem = {
  id: string
  title: string
  category: string
  year: string
  type: PortfolioType
  href: string
  /** 다른 사이트(ne, mo) 상세로 이동 */
  external: boolean
  thumbnail?: string
  summary?: string
}

const FEEDS: { type: Exclude<PortfolioType, 'LAUNCHED'>; url: string }[] = [
  { type: 'NE', url: process.env.NE_WORKS_FEED_URL || 'https://ne.jji.kr/works.json' },
  { type: 'MO', url: process.env.MO_WORKS_FEED_URL || 'https://mo.jji.kr/works.json' },
]

const REVALIDATE_SECONDS = 3600

const localItems = (type: PortfolioType): PortfolioListItem[] =>
  portfolioProjects
    .filter(p => p.type === type)
    .map(p => ({
      id: p.id, title: p.title, category: p.category, year: p.year, type: p.type,
      href: `/workroom/${p.id}`, external: false, summary: p.description,
    }))

async function fetchFeed(type: 'NE' | 'MO', url: string): Promise<PortfolioListItem[]> {
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const feed = (await res.json()) as WorkFeed
    return feed.items
      .filter(item => !item.tbu) // 준비 중(상세 없음)은 제외
      .map(item => ({
        id: `${type.toLowerCase()}-${item.id}`,
        title: item.title,
        category: item.category,
        year: item.year ?? '',
        type,
        href: item.url,
        external: true,
        thumbnail: item.thumbnail,
        summary: item.summary,
      }))
  } catch (err) {
    console.warn(`[portfolio] ${type} 목록을 가져오지 못해 로컬 데이터로 대체: ${url}`, err)
    return localItems(type)
  }
}

/** LAUNCHED(로컬) + NE + MO 를 연도 내림차순으로 */
export async function getPortfolioItems(): Promise<PortfolioListItem[]> {
  const remote = await Promise.all(FEEDS.map(f => fetchFeed(f.type, f.url)))
  const all = [...localItems('LAUNCHED'), ...remote.flat()]
  return all.sort((a, b) => (b.year || '').localeCompare(a.year || ''))
}
