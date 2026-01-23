import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Rocket, Target, Zap } from "lucide-react";

export function HeroSection() {
  const stats = [
    { icon: Users, label: "활성 멤버", value: "2,400+" },
    { icon: Rocket, label: "진행 중인 프로젝트", value: "180+" },
    { icon: Target, label: "매칭 성공률", value: "94%" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background px-4 pb-16 pt-12 md:pb-24 md:pt-20">
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-40 h-72 w-72 rounded-full bg-chart-2/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-chart-3/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto">
        {/* Badge */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
            <Zap className="h-4 w-4" />
            지금 180+ 프로젝트가 팀원을 찾고 있어요
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="mx-auto mb-6 max-w-3xl text-center text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
          Build Together,{" "}
          <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-1 bg-clip-text text-transparent">
            Grow Faster
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-center text-lg text-muted-foreground text-pretty">
          프로젝트 팀원, 스터디 그룹을 쉽고 빠르게 매칭해드려요.
          당신의 아이디어를 현실로 만들 동료를 찾아보세요.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/posts">
            <Button size="lg" className="group gap-2 rounded-full px-8 text-base shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30">
              모집글 둘러보기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/posts/new">
            <Button
              size="lg"
              variant="outline"
              className="gap-2 rounded-full px-8 text-base backdrop-blur-sm bg-transparent"
            >
              팀원 모집하기
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-card shadow-sm">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</p>
              <p className="text-xs text-muted-foreground md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
