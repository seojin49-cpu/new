"use client";

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Loader2, Send, BookOpen, Calendar, MapPin, Clock, MessageCircle } from "lucide-react";

interface FormErrors {
  title?: string;
  summary?: string;
  subject?: string;
  day_of_week?: string;
  location?: string;
  duration?: string;
  contact_method?: string;
}

export default function NewPostPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    subject: "",
    day_of_week: "",
    location: "",
    duration: "",
    contact_method: "",
  });

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) newErrors.title = "제목을 입력해주세요";
    if (!formData.summary.trim()) newErrors.summary = "요약을 입력해주세요";
    if (!formData.subject.trim()) newErrors.subject = "주제를 입력해주세요";
    if (!formData.day_of_week.trim()) newErrors.day_of_week = "요일을 입력해주세요";
    if (!formData.location.trim()) newErrors.location = "장소를 입력해주세요";
    if (!formData.duration.trim()) newErrors.duration = "기간을 입력해주세요";
    if (!formData.contact_method.trim()) newErrors.contact_method = "연락 방법을 입력해주세요";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({ title: "필수 항목을 모두 입력해주세요", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({ title: "모집글이 등록되었습니다!" });
      router.push("/posts");
    }, 1000);
  };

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

      <h1 className="mb-8 text-2xl font-bold text-foreground md:text-3xl">
        새 모집글 작성
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BookOpen className="h-5 w-5 text-primary" />
              기본 정보
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">카테고리:</span>
              <Badge className="rounded-full bg-primary/10 text-primary">
                프로젝트
              </Badge>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">
                제목 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                name="title"
                placeholder="모집글 제목을 입력하세요"
                value={formData.title}
                onChange={handleChange}
                className={`rounded-xl ${errors.title ? "border-destructive" : ""}`}
                aria-invalid={!!errors.title}
                aria-describedby={errors.title ? "title-error" : undefined}
              />
              {errors.title && (
                <p id="title-error" className="text-sm text-destructive">
                  {errors.title}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="summary">
                요약 <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="summary"
                name="summary"
                placeholder="간단한 소개를 입력하세요"
                rows={4}
                value={formData.summary}
                onChange={handleChange}
                className={`rounded-xl resize-none ${errors.summary ? "border-destructive" : ""}`}
                aria-invalid={!!errors.summary}
                aria-describedby={errors.summary ? "summary-error" : undefined}
              />
              {errors.summary && (
                <p id="summary-error" className="text-sm text-destructive">
                  {errors.summary}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Project Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="h-5 w-5 text-chart-2" />
              프로젝트 정보
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="subject">
                  주제 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="예: React, 알고리즘"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`rounded-xl ${errors.subject ? "border-destructive" : ""}`}
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && (
                  <p className="text-sm text-destructive">{errors.subject}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="day_of_week">
                  요일 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="day_of_week"
                  name="day_of_week"
                  placeholder="예: 토요일, 주말"
                  value={formData.day_of_week}
                  onChange={handleChange}
                  className={`rounded-xl ${errors.day_of_week ? "border-destructive" : ""}`}
                  aria-invalid={!!errors.day_of_week}
                />
                {errors.day_of_week && (
                  <p className="text-sm text-destructive">{errors.day_of_week}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  장소 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="예: 강남역, 온라인"
                  value={formData.location}
                  onChange={handleChange}
                  className={`rounded-xl ${errors.location ? "border-destructive" : ""}`}
                  aria-invalid={!!errors.location}
                />
                {errors.location && (
                  <p className="text-sm text-destructive">{errors.location}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration" className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  기간 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="duration"
                  name="duration"
                  placeholder="예: 3개월"
                  value={formData.duration}
                  onChange={handleChange}
                  className={`rounded-xl ${errors.duration ? "border-destructive" : ""}`}
                  aria-invalid={!!errors.duration}
                />
                {errors.duration && (
                  <p className="text-sm text-destructive">{errors.duration}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5 text-chart-5" />
              연락 정보
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="contact_method">
                연락 방법 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contact_method"
                name="contact_method"
                placeholder="예: 오픈카톡, 이메일, 디스코드"
                value={formData.contact_method}
                onChange={handleChange}
                className={`rounded-xl ${errors.contact_method ? "border-destructive" : ""}`}
                aria-invalid={!!errors.contact_method}
              />
              {errors.contact_method && (
                <p className="text-sm text-destructive">{errors.contact_method}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link href="/posts">
            <Button
              type="button"
              variant="outline"
              className="w-full rounded-full sm:w-auto bg-transparent"
              disabled={isSubmitting}
            >
              취소
            </Button>
          </Link>
          <Button
            type="submit"
            className="w-full gap-2 rounded-full sm:w-auto"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                등록 중...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                등록하기
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
