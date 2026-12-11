"use client";

/*
  Blog 목록
  - 상단: 큰 제목 "Blog (개수)" + 구분선 + Category 필터 (components/CategoryTabs.tsx)
  - 데스크탑: 3열 엇갈림 배치 (왼쪽 끝 / 가운데(아래로 내려감) / 오른쪽 끝)
  - 모바일: 1열
  - 데이터: src/data/blog.ts
*/
import { useMemo, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { PageHeading, FilterGroup } from "@/components/CategoryTabs";
import { ItemReveal, ItemRevealMedia } from "@/components/ItemReveal";
import { blogPosts, type BlogPost } from "@/data/blog";

// 열별 카드 폭 / 정렬 (이미지 기준 약 24.5% · 24% · 26.8%)
const COLUMNS = [
  { width: "24.5vw", justify: "justify-self-start", offset: "0px" },
  { width: "24vw", justify: "justify-self-center", offset: "13vw" }, // 가운데 열은 아래로 엇갈림
  { width: "26.8vw", justify: "justify-self-end", offset: "0px" },
];

function Card({ post }: { post: BlogPost }) {
  const body = (
    <>
      <div className="relative overflow-hidden" style={{ aspectRatio: "1 / 1" }}>
        {/* 이미지: 살짝 확대된 상태에서 제자리로 (등장 효과) */}
        <ItemRevealMedia className="absolute inset-0" style={{ background: post.thumbnail ? "#eee" : post.color || "#eee" }}>
          {post.thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.thumbnail} alt={post.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          )}
        </ItemRevealMedia>
      </div>
      <p style={{ padding: "14px var(--px) 0", fontSize: "clamp(14px, 0.95vw, 18px)", fontWeight: 300, letterSpacing: "-0.03em" }}>
        {post.title}
      </p>
    </>
  );
  return (
    <Link href={`/blog/${post.slug}`} className="group block hover:opacity-80 transition-opacity">{body}</Link>
  );
}

export default function BlogPage() {
  const [category, setCategory] = useState("ALL");

  const categories = useMemo(() => Array.from(new Set(blogPosts.map((p) => p.category))), []);
  const shown = useMemo(
    () => (category === "ALL" ? blogPosts : blogPosts.filter((p) => p.category === category)),
    [category],
  );
  const tabs = [
    { value: "ALL", label: "All", count: blogPosts.length },
    ...categories.map((c) => ({ value: c, label: c, count: blogPosts.filter((p) => p.category === c).length })),
  ];
  // 3열로 나눠 담기 (1→왼쪽, 2→가운데, 3→오른쪽 순)
  const cols = [0, 1, 2].map((c) => shown.filter((_, i) => i % 3 === c));

  return (
    <PageShell>
      <PageHeading title="Blog" count={blogPosts.length}>
        <FilterGroup id="blog" label="Category" tabs={tabs} active={category} onChange={setCategory} />
      </PageHeading>

      {/* 데스크탑: 3열 엇갈림 */}
      <div className="hidden md:grid grid-cols-3 items-start">
        {cols.map((list, c) => (
          <div key={c} className={`flex flex-col ${COLUMNS[c].justify}`} style={{ width: COLUMNS[c].width, paddingTop: COLUMNS[c].offset, rowGap: "13vw" }}>
            {list.map((post, i) => (
              <ItemReveal key={`${category}-${post.id}`} delay={c * 0.12 + i * 0.02}>
                <Card post={post} />
              </ItemReveal>
            ))}
          </div>
        ))}
      </div>

      {/* 모바일: 1열 */}
      <div className="md:hidden flex flex-col" style={{ rowGap: 48 }}>
        {shown.map((post) => (
          <ItemReveal key={`${category}-${post.id}`}>
            <Card post={post} />
          </ItemReveal>
        ))}
      </div>
    </PageShell>
  );
}
