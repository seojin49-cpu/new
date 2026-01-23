import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/posts/PostCard";
import { EmptyState } from "@/components/posts/EmptyState";
import { getAllPosts } from "@/lib/data";
import type { Post } from "@/lib/data";
import { PenSquare } from "lucide-react";

interface PostsPageProps {
  searchParams: Promise<{ category?: string }>;
}

const categoryMap: Record<string, string> = {
  Development: "개발",
  Study: "스터디",
  Project: "프로젝트",
};

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const allPosts = getAllPosts();
  const resolvedSearchParams = await searchParams;
  const category = resolvedSearchParams.category;

  // 카테고리 필터링
  let filteredPosts: Post[] = allPosts;
  if (category && categoryMap[category]) {
    filteredPosts = allPosts.filter((post) => post.category === categoryMap[category]);
  }

  // 최신순 정렬 (created_at 내림차순)
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
            모집글
          </h1>
          <p className="text-muted-foreground">
            {category
              ? `${categoryMap[category]} 카테고리의 모집글 ${sortedPosts.length}개`
              : `전체 모집글 ${sortedPosts.length}개`}
          </p>
        </div>
        <Link href="/posts/new">
          <Button className="gap-2 rounded-full">
            <PenSquare className="h-4 w-4" />
            <span className="hidden sm:inline">새 글 작성</span>
            <span className="sm:hidden">작성</span>
          </Button>
        </Link>
      </div>

      {sortedPosts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
