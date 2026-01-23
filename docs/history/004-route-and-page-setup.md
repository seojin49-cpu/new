# 라우트 및 페이지 설정

## 기본 정보
- **작업 날짜:** 2026년 1월 23일
- **작업자:** 시니어 개발자 & AI 파트너 (Composer)
- **작업 유형:** 라우트 경로 점검 및 페이지 생성

## 작업 배경
메인 페이지의 모든 버튼과 링크를 점검하고, `docs/FLOW.md`와 `docs/PRD.md`에 정의된 페이지 구조와 현재 코드의 href 경로를 비교하여 누락된 페이지를 생성하고 잘못된 경로를 수정했습니다.

## 문서에서 정의된 페이지 구조

### FLOW.md 기준
- `/main` → 실제 구현: `/` (메인 페이지)
- `/posts` → 모집글 목록 페이지
- `/posts/new` → 새 글 작성 페이지
- `/posts/id` → 게시글 상세 페이지

### PRD.md 기준
- **랜딩(Landing):** 메인 페이지 (`/`)
- **탐색(Discovery):** 카테고리 필터를 활용한 모집글 리스트 (`/posts`, `/posts?category=...`)
- **작성(Creation):** 새 글 작성 (`/posts/new`)
- **연결(Connection):** 상세 페이지 (`/posts/[id]`)

## 발견된 문제점

### 1. 누락된 페이지
- `/posts/page.tsx` - 모집글 목록 페이지가 존재하지 않아 404 발생
- `/privacy/page.tsx` - Footer의 개인정보처리방침 링크가 404 발생
- `/terms/page.tsx` - Footer의 이용약관 링크가 404 발생

### 2. 기본적인 UI만 있는 페이지
- `/posts/new/page.tsx` - 최소한의 텍스트만 있음
- `/login/page.tsx` - 최소한의 텍스트만 있음
- `/posts/[id]/page.tsx` - 최소한의 텍스트만 있음

## 수행한 작업

### 1. `/posts/page.tsx` 생성
**목적:** 모집글 목록 페이지 구현

**주요 기능:**
- 카테고리 필터링 지원 (`/posts?category=Development|Study|Project`)
- 최신순 정렬 (created_at 내림차순)
- PostCard 컴포넌트를 사용한 카드 형태 리스트 뷰
- 빈 상태 처리 (EmptyState 컴포넌트)

**구현 내용:**
```typescript
- searchParams를 통한 쿼리 파라미터 처리
- categoryMap을 통한 카테고리 매핑 (Development → 개발, Study → 스터디, Project → 프로젝트)
- getAllPosts()로 데이터 조회 후 필터링 및 정렬
- 반응형 그리드 레이아웃 (md:grid-cols-2 lg:grid-cols-3)
```

### 2. `/posts/new/page.tsx` UI 개선
**변경 사항:**
- 헤더 섹션 추가 (제목 및 설명)
- 컨테이너 스타일링 개선 (border, bg-card, padding)
- 일관된 디자인 시스템 적용 (text-foreground, text-muted-foreground)

### 3. `/login/page.tsx` UI 개선
**변경 사항:**
- 헤더 섹션 추가 (제목 및 설명)
- 중앙 정렬된 카드 레이아웃 (max-w-md)
- 일관된 디자인 시스템 적용

### 4. `/posts/[id]/page.tsx` UI 개선
**변경 사항:**
- "목록으로 돌아가기" 버튼 추가 (ArrowLeft 아이콘)
- 게시글 정보 표시 (카테고리 배지, 제목, 요약)
- notFound() 처리로 존재하지 않는 게시글 404 처리
- 일관된 디자인 시스템 적용

### 5. `/privacy/page.tsx` 생성
**목적:** Footer의 개인정보처리방침 링크 404 해결

**구현 내용:**
- 최소한의 헤더 및 레이아웃
- 향후 내용 추가를 위한 구조만 제공

### 6. `/terms/page.tsx` 생성
**목적:** Footer의 이용약관 링크 404 해결

**구현 내용:**
- 최소한의 헤더 및 레이아웃
- 향후 내용 추가를 위한 구조만 제공

## 검증된 링크 목록

### 메인 페이지 컴포넌트
- **HeroSection:**
  - `/posts` → 모집글 둘러보기 버튼 ✓
  - `/posts/new` → 팀원 모집하기 버튼 ✓

- **CategoriesSection:**
  - `/posts?category=Development` → 개발 카테고리 ✓
  - `/posts?category=Study` → 스터디 카테고리 ✓
  - `/posts?category=Project` → 사이드 프로젝트 카테고리 ✓

- **RecentPostsSection:**
  - `/posts` → 전체 보기 링크 ✓
  - `/posts/${post.id}` → PostCard를 통한 상세 페이지 링크 ✓

- **CTABanner:**
  - `/posts/new` → 모집글 작성하기 버튼 ✓

- **EmptyState:**
  - `/posts/new` → 새 글 작성 버튼 ✓

### 공통 컴포넌트
- **Header:**
  - `/` → 로고 링크 ✓
  - `/posts` → 모집글 메뉴 ✓
  - `/posts/new` → 새 글 작성 메뉴 ✓
  - `/login` → 로그인 메뉴 ✓

- **Footer:**
  - `/` → 로고 링크 ✓
  - `/posts` → 모집글 보기 ✓
  - `/posts/new` → 새 글 작성 ✓
  - `/posts?category=Development` → 개발 카테고리 ✓
  - `/posts?category=Study` → 스터디 카테고리 ✓
  - `/posts?category=Project` → 사이드 프로젝트 카테고리 ✓
  - `/privacy` → 개인정보처리방침 ✓
  - `/terms` → 이용약관 ✓
  - `mailto:support@build-high.com` → 이메일 링크 ✓
  - `https://github.com` → GitHub 링크 ✓

## 변경된 파일 목록

### 생성된 파일
1. `app/posts/page.tsx` - 모집글 목록 페이지
2. `app/privacy/page.tsx` - 개인정보처리방침 페이지
3. `app/terms/page.tsx` - 이용약관 페이지

### 수정된 파일
1. `app/posts/new/page.tsx` - UI 개선 (헤더 추가)
2. `app/login/page.tsx` - UI 개선 (헤더 추가)
3. `app/posts/[id]/page.tsx` - UI 개선 (헤더 및 네비게이션 추가)

## 기술적 세부사항

### 카테고리 필터링 로직
```typescript
const categoryMap: Record<string, string> = {
  Development: "개발",
  Study: "스터디",
  Project: "프로젝트",
};
```
- URL 쿼리 파라미터의 영문 카테고리를 한글 카테고리로 매핑
- 향후 데이터베이스 스키마와 일치하도록 조정 필요

### 정렬 로직
- `created_at` 기준 내림차순 정렬
- PRD.md의 요구사항에 따라 최신 등록순으로 정렬

### 404 처리
- `/posts/[id]/page.tsx`에서 `getPostById()`로 게시글 조회
- 존재하지 않는 경우 `notFound()` 호출하여 Next.js 404 페이지 표시

## 향후 개선 사항

1. **데이터 일관성:**
   - 현재 더미 데이터의 카테고리가 "프로젝트"로 통일되어 있음
   - PRD.md에 따르면 "Development", "Study", "Project"로 구분 필요
   - 실제 데이터베이스 연동 시 카테고리 값 통일 필요

2. **페이지 기능 구현:**
   - `/posts/new/page.tsx` - 실제 글 작성 폼 구현 필요
   - `/login/page.tsx` - 실제 로그인 폼 구현 필요
   - `/posts/[id]/page.tsx` - 상세 내용 표시 및 삭제 기능 구현 필요

3. **법적 문서:**
   - `/privacy/page.tsx` - 실제 개인정보처리방침 내용 작성 필요
   - `/terms/page.tsx` - 실제 이용약관 내용 작성 필요

## 결론
모든 메인 페이지의 링크와 버튼이 정상적으로 작동하도록 필요한 페이지를 생성하고 기존 페이지의 UI를 개선했습니다. 문서에 정의된 페이지 구조와 현재 구현이 일치하며, 모든 경로가 올바르게 설정되었습니다.
