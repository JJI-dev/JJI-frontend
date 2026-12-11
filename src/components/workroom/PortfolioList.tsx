"use client";

/*
  Workroom 목록
  - 상단: 큰 제목 "Workroom (개수)" + 구분선 + 필터 줄 (components/CategoryTabs.tsx)
      Studio: All · NE · MO  /  Category: 현재 Studio 안의 category 값으로 자동 생성
  - 2열 썸네일 그리드 (화면 끝까지, 썸네일 없으면 회색 박스)
*/
import { useMemo, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { PageHeading, FilterGroup } from "@/components/CategoryTabs";
import { ItemReveal, ItemRevealMedia } from "@/components/ItemReveal";
import type { PortfolioListItem } from "@/lib/workFeeds";

type SiteFilter = "ALL" | "NE" | "MO";
const SITE_TABS: { value: SiteFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "NE", label: "NE" },
  { value: "MO", label: "MO" },
];

export default function PortfolioList({ projects }: { projects: PortfolioListItem[] }) {
  const [site, setSite] = useState<SiteFilter>("ALL");
  const [category, setCategory] = useState<string>("ALL");

  const bySite = useMemo(
    () => (site === "ALL" ? projects : projects.filter((p) => p.type === site)),
    [site, projects],
  );
  const categories = useMemo(
    () => Array.from(new Set(bySite.map((p) => p.category).filter(Boolean))),
    [bySite],
  );
  const shown = useMemo(
    () => (category === "ALL" ? bySite : bySite.filter((p) => p.category === category)),
    [category, bySite],
  );

  const siteTabs = SITE_TABS.map((t) => ({
    ...t,
    count: t.value === "ALL" ? projects.length : projects.filter((p) => p.type === t.value).length,
  }));
  const catTabs = [
    { value: "ALL", label: "All", count: bySite.length },
    ...categories.map((c) => ({ value: c, label: c, count: bySite.filter((p) => p.category === c).length })),
  ];

  const changeSite = (v: SiteFilter) => {
    setSite(v);
    setCategory("ALL");
  };

  return (
    <PageShell>
      {/* 제목 + 필터 (Studio | Category) — 메인과 같은 68 : 32 축 */}
      <PageHeading title="Workroom" count={projects.length}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] lg:gap-x-[clamp(24px,2.7vw,52px)] gap-y-3">
          <FilterGroup id="site" label="Studio" tabs={siteTabs} active={site} onChange={changeSite} />
          <FilterGroup id="cat" label="Category" tabs={catTabs} active={category} onChange={setCategory} />
        </div>
      </PageHeading>

      {/* 2열 그리드 (화면 끝까지) */}
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 8 }}>
        {shown.map((project, i) => (
          <ItemReveal key={`${site}-${category}-${project.id}`} delay={(i % 2) * 0.12}>
            <Link href={project.href} className="group relative block overflow-hidden" style={{ aspectRatio: "1.1 / 1", background: "#eee" }}>
              {/* 이미지: 살짝 확대된 상태에서 제자리로 (등장 효과) */}
              <ItemRevealMedia className="absolute inset-0" style={{ background: "#eee" }}>
                {project.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </ItemRevealMedia>
              {/* 마우스 올리면 제목 표시 */}
              <div
                className="absolute left-0 right-0 bottom-0 flex justify-between items-end gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ padding: "16px var(--px)", background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)", color: "#fff" }}
              >
                <span style={{ fontSize: "clamp(16px, 1.4vw, 26px)", fontWeight: 500, letterSpacing: "-0.04em" }}>{project.title}</span>
                <span style={{ fontSize: 13, fontWeight: 300, letterSpacing: "-0.02em" }}>{project.type} · {project.year}</span>
              </div>
            </Link>
          </ItemReveal>
        ))}
      </div>
    </PageShell>
  );
}
