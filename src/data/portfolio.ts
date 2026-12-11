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
];

export const portfolioTypeLabel: Record<PortfolioType, string> = {
  NE: "NE",
  MO: "MO",
  LAUNCHED: "Launched",
};
