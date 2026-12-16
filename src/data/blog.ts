/*
  JJI 블로그 글 목록
  - 본문: content/blog/{slug}.mdx  (없으면 상세에 '준비 중' 표시)
  - 목록 카드 클릭 → /blog/{slug} (상세는 @jji/ui PostDetail, ne·mo 블로그와 동일)
  - category: 상단 탭에 자동으로 표시 (All(개수) + 카테고리들)
  - thumbnail: 이미지 주소 (없으면 회색 박스)
  - color: 상세 상단 배경색 (없으면 기본색), textColor: 상단 글자색 (생략 시 자동)
*/
export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date?: string;
  excerpt?: string;
  tags?: string[];
  thumbnail?: string;
  color?: string;
  textColor?: string;
};

/* 글 목록 (최신이 위) */
const POSTS: BlogPost[] = [
  {
    id: "native-cross-hybrid-app",
    slug: "native-cross-hybrid-app",
    title: "네이티브 · 크로스플랫폼 · 하이브리드 앱 차이 한눈에 비교",
    category: "PM",
    date: "2026-12-17",
    excerpt: "면접에서 반대로 말했던 네이티브와 크로스플랫폼. 세 가지 앱 개발 방식의 차이와 선택 기준, 기획자가 확인해야 할 것들을 정리했다.",
    tags: ["#앱", "#네이티브", "#크로스플랫폼", "#하이브리드", "#웹뷰", "#PM"],
    thumbnail: "/blog/native-cross-hybrid-app.jpg",
    color: "#3D2BBF",
    textColor: "#FFFFFF",
  },
  { id: "ai-prompt-design", slug: "ai-prompt-design", title: "AI 프롬프트는 어떻게 써야할까? - 디자인편", category: "Ai", date: "2026-11-20", color: "#B31B1B", tags: ["#AI", "#프롬프트"], excerpt: "프롬프트를 잘 쓰기 위한 기본 원칙을 정리합니다." },
  { id: "ai-prompt-dev", slug: "ai-prompt-dev", title: "AI 프롬프트는 어떻게 써야할까? - 개발편", category: "Ai", date: "2026-11-20", color: "#B31B1B", tags: ["#AI", "#프롬프트"], excerpt: "프롬프트를 잘 쓰기 위한 기본 원칙을 정리합니다." },
  { id: "ai-prompt-planning", slug: "ai-prompt-planning", title: "AI 프롬프트는 어떻게 써야할까? - 기획편", category: "Ai", date: "2026-11-20", color: "#B31B1B", tags: ["#AI", "#프롬프트"], excerpt: "프롬프트를 잘 쓰기 위한 기본 원칙을 정리합니다." },
  {
    id: "sql-for-pm",
    slug: "sql-for-pm",
    title: "PM에게 SQL이 필요한 순간",
    category: "Data",
    date: "2026-12-11",
    excerpt: "SQLD를 준비하면서 정리한, PM이 SQL을 알아야 하는 이유와 자주 쓰는 쿼리 다섯 가지, 숫자를 믿기 전에 확인할 것들.",
    tags: ["#SQL", "#데이터", "#SQLD", "#지표", "#PM"],
    thumbnail: "/blog/sql-for-pm.jpg",
    color: "#007A55",
    textColor: "#FFFFFF",
  },
  {
    id: "what-makes-a-great-pm",
    slug: "what-makes-a-great-pm",
    title: "일 잘하는 PM은 뭐가 다를까?",
    category: "PM",
    date: "2026-12-11",
    excerpt: "일 잘하는 PM의 조건 다섯 가지를 내 부족한 점과 함께 짚어보고, 앞으로 어떻게 일할지 정리했다.",
    tags: ["#PM", "#커뮤니케이션", "#문서작성", "#우선순위", "#성과", "#회고"],
    thumbnail: "/blog/what-makes-a-great-pm.jpg",
    color: "#0048FF",
    textColor: "#FFFFFF",
  },
];


export const blogPosts: BlogPost[] = POSTS;

export const getPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
