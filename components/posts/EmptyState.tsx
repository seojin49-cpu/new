'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileQuestion, PenSquare } from "lucide-react";

export function EmptyState() {
  return (
    <Card className="flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <FileQuestion className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-card-foreground">
        아직 모집글이 없어요
      </h3>
      <p className="mb-6 text-sm text-muted-foreground">
        첫 번째 프로젝트의 주인공이 되어보세요!
      </p>
      <Link href="/posts/new">
        <Button className="gap-2 rounded-full">
          <PenSquare className="h-4 w-4" />
          새 글 작성
        </Button>
      </Link>
    </Card>
  );
}
