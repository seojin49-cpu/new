import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function CTABanner() {
  return (
    <section className="container mx-auto px-4 pb-16">
      <Card className="relative overflow-hidden border-0 bg-gradient-to-r from-primary to-chart-2 p-8 text-primary-foreground md:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        
        <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h3 className="mb-2 text-2xl font-bold md:text-3xl text-balance">
              지금 바로 시작해보세요
            </h3>
            <p className="text-primary-foreground/80">
              당신의 아이디어를 함께 실현할 팀원이 기다리고 있어요
            </p>
          </div>
          <Link href="/posts/new">
            <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
              모집글 작성하기
            </Button>
          </Link>
        </div>
      </Card>
    </section>
  );
}
