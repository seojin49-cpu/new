import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Code2, BookOpen, Briefcase } from "lucide-react";

export function CategoriesSection() {
  const categories = [
    { icon: Code2, label: "개발", count: 52, href: "/posts?category=Development" },
    { icon: BookOpen, label: "스터디", count: 38, href: "/posts?category=Study" },
    { icon: Briefcase, label: "사이드 프로젝트", count: 24, href: "/posts?category=Project" },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">카테고리</h2>
          <p className="text-muted-foreground">관심 분야를 선택해보세요</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {categories.map((category, index) => {
          const chartColors = [
            "bg-chart-1/10 text-chart-1",
            "bg-chart-2/10 text-chart-2",
            "bg-chart-3/10 text-chart-3",
          ];
          return (
            <Link key={category.label} href={category.href}>
              <Card className="group cursor-pointer border-0 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <div className={`mb-4 inline-flex rounded-xl p-3 ${chartColors[index]}`}>
                  <category.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.label}
                </h3>
                <p className="text-sm text-muted-foreground">{category.count}개의 모집글</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
