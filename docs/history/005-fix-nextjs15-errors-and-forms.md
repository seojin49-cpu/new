# Next.js 15 규격 준수 및 폼 구현

## 기본 정보
- **작업 날짜:** 2026년 1월 23일
- **작업자:** 시니어 개발자 & AI 파트너 (Composer)
- **작업 유형:** Next.js 15 규격 준수 및 폼 UI 구현

## 작업 배경
Next.js 15에서 `searchParams`와 `params`가 Promise로 변경되어 await 처리가 필요하게 되었습니다. 또한 `/posts/new`와 `/login` 페이지가 연결은 되었으나 실제 입력이 가능한 폼이 구현되지 않은 상태였습니다. PRD.md의 요구사항에 맞춰 실제 폼을 구현하고 Next.js 15 규격을 준수하도록 수정했습니다.

## 수행한 작업

### 1. Next.js 15 규격 준수

#### 1.1 `app/posts/page.tsx` 수정
**변경 사항:**
- `searchParams`를 `Promise<{ category?: string }>` 타입으로 변경
- 함수를 `async`로 변경하고 `await searchParams` 처리

**수정 전:**
```typescript
interface PostsPageProps {
  searchParams: { category?: string };
}

export default function PostsPage({ searchParams }: PostsPageProps) {
  const category = searchParams.category;
  // ...
}
```

**수정 후:**
```typescript
interface PostsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const resolvedSearchParams = await searchParams;
  const category = resolvedSearchParams.category;
  // ...
}
```

#### 1.2 `app/posts/[id]/page.tsx` 수정
**변경 사항:**
- `params`를 `Promise<{ id: string }>` 타입으로 변경
- 함수를 `async`로 변경하고 `await params` 처리

**수정 전:**
```typescript
interface PostDetailPageProps {
  params: { id: string };
}

export default function PostDetailPage({ params }: PostDetailPageProps) {
  const post = getPostById(params.id);
  // ...
}
```

**수정 후:**
```typescript
interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const resolvedParams = await params;
  const post = getPostById(resolvedParams.id);
  // ...
}
```

### 2. 필요한 UI 컴포넌트 추가

#### 2.1 `components/ui/textarea.tsx` 생성
tmp-vo의 Textarea 컴포넌트를 참고하여 메인 프로젝트에 추가했습니다.

**주요 특징:**
- Radix UI 스타일의 접근성 고려
- Tailwind CSS 클래스 기반 스타일링
- `aria-invalid` 속성 지원으로 에러 상태 표시 가능

#### 2.2 `components/ui/select.tsx` 생성
tmp-vo의 Select 컴포넌트를 참고하여 메인 프로젝트에 추가했습니다.

**주요 특징:**
- `@radix-ui/react-select` 기반
- SelectTrigger, SelectContent, SelectItem 등 하위 컴포넌트 제공
- 접근성 및 키보드 네비게이션 지원

### 3. 모집글 작성 폼 구현 (`/posts/new`)

#### 3.1 PRD.md 요구사항 반영
- **카테고리:** Development, Study, Project 중 선택 (Select 컴포넌트 사용)
- **제목:** 필수, 최소 5자 이상 (유효성 검사 구현)
- **요약:** 필수 항목
- **상세 내용:** 향후 추가 예정
- **태그:** 기술/요일/장소/기간 필드 제공
- **연락처 링크:** 필수 항목

#### 3.2 폼 구조
**기본 정보 섹션:**
- 카테고리 선택 (Select)
- 제목 입력 (Input)
- 요약 입력 (Textarea)

**프로젝트 정보 섹션:**
- 주제 (Input)
- 요일 (Input)
- 장소 (Input)
- 기간 (Input)

**연락 정보 섹션:**
- 연락 방법 (Input)

#### 3.3 유효성 검사
- 모든 필수 항목 검증
- 제목 최소 5자 이상 검증
- 실시간 에러 메시지 표시
- 입력 시 에러 자동 해제

#### 3.4 UI/UX 특징
- Card 컴포넌트로 섹션 구분
- 아이콘을 활용한 시각적 구분
- 반응형 레이아웃 (sm:grid-cols-2)
- 로딩 상태 표시 (Loader2 아이콘)
- rounded-xl 스타일로 일관된 디자인

### 4. 로그인 폼 구현 (`/login`)

#### 4.1 폼 필드
- 이메일 (email input)
- 비밀번호 (password input)

#### 4.2 유효성 검사
- 이메일 형식 검증 (정규식 사용)
- 비밀번호 최소 6자 이상 검증
- 실시간 에러 메시지 표시

#### 4.3 UI/UX 특징
- 중앙 정렬된 Card 레이아웃
- Sparkles 아이콘을 활용한 브랜딩
- MVP 안내 배너 (로그인 없이 이용 가능)
- 로딩 상태 표시
- "메인으로 돌아가기" 링크 제공

### 5. 빌드 설정 수정

#### 5.1 `tsconfig.json` 수정
tmp-vo 폴더를 빌드에서 제외하도록 설정:

```json
{
  "exclude": ["node_modules", "tmp-vo"]
}
```

**이유:**
- tmp-vo는 참조용 폴더로 실제 빌드에 포함되지 않아야 함
- tmp-vo의 의존성(@vercel/analytics 등)이 메인 프로젝트에 없어 빌드 에러 발생 방지

## 변경된 파일 목록

### 생성된 파일
1. `components/ui/textarea.tsx` - Textarea 컴포넌트
2. `components/ui/select.tsx` - Select 컴포넌트 및 하위 컴포넌트들

### 수정된 파일
1. `app/posts/page.tsx` - Next.js 15 규격 준수 (searchParams await 처리)
2. `app/posts/[id]/page.tsx` - Next.js 15 규격 준수 (params await 처리)
3. `app/posts/new/page.tsx` - 모집글 작성 폼 완전 구현
4. `app/login/page.tsx` - 로그인 폼 완전 구현
5. `tsconfig.json` - tmp-vo 폴더 빌드 제외

## 기술적 세부사항

### Next.js 15 변경사항
Next.js 15부터 `searchParams`와 `params`가 Promise로 변경되었습니다. 이는 다음과 같은 이유 때문입니다:

1. **성능 최적화:** 동적 파라미터 처리를 비동기로 처리하여 성능 향상
2. **보안 강화:** 서버 컴포넌트에서 안전한 데이터 처리
3. **타입 안정성:** Promise 타입으로 명시적 비동기 처리

### 폼 상태 관리
- React의 `useState`를 사용한 클라이언트 사이드 상태 관리
- 각 필드별 에러 상태 관리
- 제출 중 상태 관리 (isSubmitting)

### 유효성 검사 전략
- 클라이언트 사이드 실시간 검증
- 사용자 친화적인 에러 메시지
- 입력 시 에러 자동 해제로 UX 개선

### 디자인 시스템 일관성
- tmp-vo의 스타일을 참고하여 일관된 디자인 유지
- Card, Input, Button 등 공통 컴포넌트 활용
- rounded-xl, gap-2 등 일관된 스타일링

## 빌드 검증 결과

### 빌드 성공
```
✓ Compiled successfully in 1855.0ms
✓ Generating static pages using 15 workers (9/9) in 591.0ms
```

### 생성된 라우트
- `/` (Static)
- `/_not-found` (Static)
- `/login` (Static)
- `/posts` (Static)
- `/posts/[id]` (Dynamic)
- `/posts/new` (Static)
- `/privacy` (Static)
- `/terms` (Static)

### 타입 에러
- 없음 (모든 파일이 TypeScript 타입 체크 통과)

## 향후 개선 사항

1. **폼 제출 기능:**
   - 현재는 시뮬레이션으로 구현되어 있음
   - 실제 Supabase API 연동 필요
   - 성공/실패 토스트 알림 추가 (toast 라이브러리 활용)

2. **모집글 작성 폼:**
   - 상세 내용(content) 필드 추가
   - 태그 다중 선택 기능 (현재는 개별 Input)
   - 파일 업로드 기능 (이미지 등)

3. **로그인 기능:**
   - Supabase Auth 연동
   - 소셜 로그인 (Google, GitHub 등)
   - 비밀번호 재설정 기능

4. **에러 처리:**
   - 네트워크 에러 처리
   - 서버 에러 메시지 표시
   - 재시도 로직

## 결론
Next.js 15 규격에 맞춰 `searchParams`와 `params`를 Promise로 처리하도록 수정했으며, PRD.md의 요구사항에 맞춰 실제 입력이 가능한 폼을 구현했습니다. 모든 페이지가 정상적으로 빌드되며 타입 에러가 없습니다. tmp-vo 폴더는 참조용으로만 사용되도록 빌드에서 제외했습니다.
