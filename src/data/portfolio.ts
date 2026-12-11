export type PortfolioType = "NE" | "MO" | "LAUNCHED";

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  year: string;
  type: PortfolioType;
  period: string;
  role: string;
  tech: string;
  description: string;
  overview: string[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "smile-me",
    title: "Smile Me",
    category: "App/Web Service Planning",
    year: "2025",
    type: "LAUNCHED",
    period: "2025.01 - 2025.07",
    role: "Lead Service Planner",
    tech: "Next.js, Figma, SQL",
    description:
      "서비스 기획부터 공식 런칭까지 전 과정을 리드하며 결제 및 배송 시스템 등 핵심 기능을 설계했습니다.",
    overview: [
      "사용자 리서치와 IA 설계를 기반으로 핵심 구매 여정을 단순화했습니다.",
      "결제/주문/배송 흐름을 통합 설계해 전환율과 운영 효율을 함께 개선했습니다.",
    ],
  },
  {
    id: "brand-identity",
    title: "Brand Identity Studio",
    category: "Brand Design",
    year: "2025",
    type: "MO",
    period: "2025.03 - 2025.06",
    role: "Product Planner",
    tech: "Figma, Notion",
    description:
      "브랜드 톤앤매너와 캠페인 구조를 정리해 팀이 일관되게 실행할 수 있는 운영 프레임을 만들었습니다.",
    overview: [
      "브랜드 메시지 체계를 문서화하고 랜딩/콘텐츠 동선을 재정의했습니다.",
      "디자인 및 마케팅 협업 프로세스를 표준화했습니다.",
    ],
  },
  {
    id: "e-commerce",
    title: "E-Commerce Platform",
    category: "Web Service",
    year: "2024",
    type: "MO",
    period: "2024.05 - 2024.12",
    role: "Service Planner",
    tech: "Next.js, GA4, SQL",
    description:
      "상품 탐색부터 구매 완료까지 퍼널을 재설계해 이탈률을 줄이고 구매 경험을 개선했습니다.",
    overview: [
      "검색/필터 구조와 카테고리 페이지의 정보 밀도를 최적화했습니다.",
      "운영자 관점의 데이터 대시보드 요구사항을 함께 정의했습니다.",
    ],
  },
  {
    id: "illustration-hub",
    title: "Illustration Hub",
    category: "3D Art",
    year: "2024",
    type: "NE",
    period: "2024.02 - 2024.10",
    role: "Creative Planner",
    tech: "Cinema4D, Figma",
    description:
      "크리에이티브 자산의 제작-아카이빙-배포 흐름을 설계하여 작업 속도와 재사용성을 높였습니다.",
    overview: [
      "콘텐츠 유형별 제작 파이프라인과 릴리즈 캘린더를 구축했습니다.",
      "채널별 산출물 규격을 정의해 배포 품질을 표준화했습니다.",
    ],
  },
];

export const portfolioTypeLabel: Record<PortfolioType, string> = {
  NE: "NE",
  MO: "MO",
  LAUNCHED: "Launched",
};
