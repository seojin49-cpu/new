import Link from "next/link";
import { BookOpen, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold text-primary"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <span>Build-High</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              엔지니어를 위한 스터디 및 프로젝트 팀 빌딩 매칭 플랫폼
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">빠른 링크</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/posts"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  모집글 보기
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/new"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  새 글 작성
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">카테고리</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/posts?category=Development"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  개발
                </Link>
              </li>
              <li>
                <Link
                  href="/posts?category=Study"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  스터디
                </Link>
              </li>
              <li>
                <Link
                  href="/posts?category=Project"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  사이드 프로젝트
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">문의</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:support@build-high.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  이메일
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} Build-High. All rights reserved.</p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-primary transition-colors"
              >
                개인정보처리방침
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary transition-colors"
              >
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
