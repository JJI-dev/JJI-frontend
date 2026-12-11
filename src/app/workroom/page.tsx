import PortfolioList from "@/components/workroom/PortfolioList";
import { getPortfolioItems } from "@/lib/workFeeds";

/*
  포트폴리오 목록
  - LAUNCHED: src/data/portfolio.ts (JJI 내부 상세 /workroom/[id])
  - NE / MO : ne.jji.kr·mo.jji.kr 의 /works.json 에서 가져옴 → 클릭 시 각 사이트 상세
  - 1시간마다 갱신
  ※ 화면 디자인은 PortfolioList.tsx 에서 수정
*/
export const revalidate = 3600;

export default async function PortfolioPage() {
  const projects = await getPortfolioItems();
  return <PortfolioList projects={projects} />;
}
