'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Home, Lock, Mail, Sparkles } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">로그인</CardTitle>
          <CardDescription className="text-muted-foreground">
            스터디 매칭에 오신 것을 환영합니다
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Info Banner */}
          <div className="rounded-xl bg-secondary/50 p-4 text-center">
            <p className="text-sm text-secondary-foreground">
              MVP는 로그인 없이 이용 가능합니다.
              <br />
              <span className="text-muted-foreground">추후 확장 기능으로 제공될 예정이에요!</span>
            </p>
          </div>

          {/* Dummy Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                이메일
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                className="rounded-xl"
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-muted-foreground" />
                비밀번호
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                className="rounded-xl"
                disabled
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-full"
              disabled
            >
              로그인 (준비 중)
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">또는</span>
            </div>
          </div>

          {/* Main CTA */}
          <Link href="/main" className="block">
            <Button
              variant="outline"
              className="w-full gap-2 rounded-full bg-transparent"
            >
              <Home className="h-4 w-4" />
              메인으로 돌아가기
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
