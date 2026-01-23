import Link from "next/link";
import type { Post } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PostMetaChips } from "@/components/post-meta-chips";
import { Calendar } from "lucide-react";

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

export function PostCard({ post, compact = false }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="block h-full">
      <Card className="group flex h-full cursor-pointer flex-col border-border/50 bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        <CardHeader className={compact ? "pb-2" : "pb-3"}>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className={`${compact ? "text-base" : "text-lg"} line-clamp-2 font-semibold leading-tight text-card-foreground group-hover:text-primary transition-colors`}>
              {post.title}
            </CardTitle>
            <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {post.category}
            </span>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between space-y-3">
          <p className={`${compact ? "line-clamp-2 text-sm" : "line-clamp-3"} text-muted-foreground`}>
            {post.summary}
          </p>
          <div className="mt-auto space-y-3">
            {!compact && <PostMetaChips post={post} />}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{post.created_at}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
