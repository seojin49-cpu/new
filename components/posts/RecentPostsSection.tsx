import Link from "next/link";
import type { Post } from "@/lib/data";
import { PostCard } from "./PostCard";
import { EmptyState } from "./EmptyState";
import { ArrowRight } from "lucide-react";

interface RecentPostsSectionProps {
  posts: Post[];
}

export function RecentPostsSection({ posts }: RecentPostsSectionProps) {
  const recentPosts = posts.slice(0, 3);
  const hasRecentPosts = recentPosts.length > 0;

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">최근 모집글</h2>
          <p className="text-muted-foreground">방금 올라온 따끈따끈한 모집글</p>
        </div>
        {hasRecentPosts && (
          <Link
            href="/posts"
            className="group flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            전체 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      {hasRecentPosts ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} compact />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
