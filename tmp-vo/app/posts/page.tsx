"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/post-card";
import { EmptyState, ErrorState, LoadingSkeleton } from "@/components/states";
import { dummyPosts, type Post } from "@/lib/data";
import { PenSquare } from "lucide-react";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const fetchPosts = () => {
    setIsLoading(true);
    setHasError(false);

    // Simulate API call
    setTimeout(() => {
      // Uncomment below to simulate error state
      // setHasError(true);
      // setIsLoading(false);
      // return;

      setPosts(dummyPosts);
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleRetry = () => {
    fetchPosts();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          모집글
        </h1>
        <Link href="/posts/new">
          <Button className="gap-2 rounded-full">
            <PenSquare className="h-4 w-4" />
            <span className="hidden sm:inline">새 글 작성</span>
            <span className="sm:hidden">작성</span>
          </Button>
        </Link>
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSkeleton count={3} />
      ) : hasError ? (
        <ErrorState onRetry={handleRetry} />
      ) : posts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
