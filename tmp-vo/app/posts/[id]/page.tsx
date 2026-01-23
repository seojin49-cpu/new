"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PostMetaChips } from "@/components/post-meta-chips";
import { ErrorState, DetailSkeleton } from "@/components/states";
import { ConfirmModal } from "@/components/confirm-modal";
import { getPostById, type Post } from "@/lib/data";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Trash2 } from "lucide-react";

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    
    setIsLoading(true);
    setHasError(false);

    // Simulate API call
    const timer = setTimeout(() => {
      const foundPost = getPostById(id);
      if (foundPost) {
        setPost(foundPost);
      } else {
        setHasError(true);
      }
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [id]);

  const handleRetry = () => {
    if (!id) return;
    setIsLoading(true);
    setHasError(false);
    setTimeout(() => {
      const foundPost = getPostById(id);
      if (foundPost) {
        setPost(foundPost);
      } else {
        setHasError(true);
      }
      setIsLoading(false);
    }, 300);
  };

  const handleDelete = () => {
    setIsDeleting(true);

    // Simulate API call
    setTimeout(() => {
      toast({ title: "모집글이 삭제되었습니다" });
      router.push("/posts");
    }, 800);
  };

  const fetchPost = () => {
    if (!id) return;
    setIsLoading(true);
    setHasError(false);
    setTimeout(() => {
      const foundPost = getPostById(id);
      if (foundPost) {
        setPost(foundPost);
      } else {
        setHasError(true);
      }
      setIsLoading(false);
    }, 300);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/posts"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          목록으로 돌아가기
        </Link>
        <Card>
          <CardContent className="p-6">
            <DetailSkeleton />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (hasError || !post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/posts"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          목록으로 돌아가기
        </Link>
        <ErrorState onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        href="/posts"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        목록으로 돌아가기
      </Link>

      {/* Main Content */}
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/30 pb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <Badge className="rounded-full bg-primary/10 text-primary">
                {post.category}
              </Badge>
              <CardTitle className="text-2xl font-bold text-card-foreground md:text-3xl text-balance">
                {post.title}
              </CardTitle>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{post.created_at}</span>
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Summary */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground">
              소개
            </h3>
            <p className="text-card-foreground leading-relaxed whitespace-pre-wrap">
              {post.summary}
            </p>
          </div>

          {/* Meta Info */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground">
              상세 정보
            </h3>
            <PostMetaChips post={post} size="default" />
          </div>

          {/* Actions */}
          <div className="border-t border-border pt-6">
            <Button
              variant="outline"
              className="gap-2 rounded-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 className="h-4 w-4" />
              삭제
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="정말 삭제할까요?"
        description="삭제된 모집글은 복구할 수 없습니다."
        confirmLabel="삭제"
        cancelLabel="취소"
        onConfirm={handleDelete}
        isLoading={isDeleting}
        variant="destructive"
      />
    </div>
  );
}
