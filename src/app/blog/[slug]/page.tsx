/*
  JJI 블로그 상세 — ne·mo 블로그와 같은 @jji/ui PostDetail 사용
  - 본문: content/blog/{slug}.mdx (없으면 '준비 중' 안내)
  - 글 목록·카테고리: src/data/blog.ts
*/
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm"; // 표(| a | b |) 등 GFM 문법
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetail } from "@jji/ui";
import PageShell from "@/components/PageShell";
import { blogPosts, getPostBySlug } from "@/data/blog";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Blog Not Found | JJI" };
  const description = post.excerpt?.trim() || post.title;
  return {
    title: `${post.title} | JJI`,
    description,
    alternates: { canonical: `https://jji.kr/blog/${post.slug}` },
    openGraph: { title: post.title, description, url: `https://jji.kr/blog/${post.slug}`, type: "article" },
  };
}

async function readContent(slug: string) {
  try {
    const file = await fs.readFile(path.join(process.cwd(), "content/blog", `${slug}.mdx`), "utf8");
    return matter(file).content;
  } catch {
    return "";
  }
}

export default async function BlogDetailPage({ params }: Params) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const content = await readContent(post.slug);

  return (
    <PageShell topSpace={0}>
      <PostDetail
        post={post}
        posts={blogPosts}
        basePath="/blog"
        hero="cover"
        showDate={false}
        labels={{ toc: "목차" }}
        backLink={{ href: "/blog", label: "← 목록으로" }}
      >
        {content ? <MDXRemote source={content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} /> : <p>준비 중인 글입니다.</p>}
      </PostDetail>
    </PageShell>
  );
}
