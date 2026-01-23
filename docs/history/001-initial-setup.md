# 프로젝트 초기 설정

## 기본 정보
- **작업 날짜:** 2026년 1월 23일 (프로젝트 시작일)
- **작업자:** 시니어 개발자 & AI 파트너 (Composer)
- **작업 유형:** 프로젝트 초기 환경 구축 및 기획 문서화

---

## 1. 프로젝트 개요

### 프로젝트명
**Build-High (빌드하이)**

### 프로젝트 목적
대학생 개발자, 취준생, 사이드 프로젝트 희망자를 위한 **스터디 및 프로젝트 팀원 모집 커뮤니티 플랫폼**

### 핵심 가치
**5가지 핵심 데이터 칩을 통한 명확한 정보 전달**

각 모집글은 다음 5가지 핵심 정보를 시각적 칩(Badge) 형태로 표시하여 사용자가 빠르게 파악할 수 있도록 설계되었습니다:

1. **직군/기술** (`subject`) - BookOpen 아이콘
   - 예: "React / Next.js", "알고리즘", "TypeScript", "풀스택 개발", "UI/UX 디자인"

2. **요일** (`day_of_week`) - CalendarDays 아이콘
   - 예: "토요일", "수요일", "일요일", "주말", "금요일"

3. **장소** (`location`) - MapPin 아이콘
   - 예: "강남역 스터디카페", "온라인 (디스코드)", "홍대 카페", "판교"

4. **기간** (`duration`) - Clock 아이콘
   - 예: "3개월", "2개월", "1개월", "6개월"

5. **연락 방법** (`contact_method`) - MessageCircle 아이콘
   - 예: "오픈카톡", "디스코드", "이메일"

이러한 정보 구조화를 통해 사용자는 모집글 카드만 보고도 핵심 정보를 즉시 파악할 수 있으며, 불필요한 클릭을 줄이고 효율적인 매칭이 가능합니다.

### 타겟 유저
- 대학생 개발자
- 취준생
- 사이드 프로젝트 희망자

### 디자인 컨셉
v0.dev 기반의 **보라색 포인트 컬러(`#C084FC`)**를 활용한 전문적이고 깔끔한 UI
- 모서리: `rounded-2xl` 기본 적용
- 그림자: 부드러운 `shadow-md` 활용
- 배경: 파스텔톤의 밝고 깔끔한 색상 유지

---

## 2. 기술 스택 선정 이유 (Tech Stack)

### Framework: Next.js 16.1.4 (App Router)
**선정 이유:**
- **SEO 최적화:** 서버 사이드 렌더링(SSR) 및 정적 생성(SSG)을 통한 검색 엔진 최적화
- **최적화된 사용자 경험:** 자동 코드 스플리팅, 이미지 최적화, 폰트 최적화 등 내장 기능
- **App Router:** React Server Components를 활용한 현대적인 아키텍처
- **타입 안정성:** TypeScript와의 완벽한 통합

### Styling: Tailwind CSS 4 + Lucide React
**선정 이유:**
- **빠른 UI 프로토타이핑:** 유틸리티 클래스를 통한 즉각적인 스타일링
- **일관된 디자인 시스템:** 디자인 토큰을 통한 체계적인 스타일 관리
- **아이콘 표준화:** Lucide React를 프로젝트 표준 아이콘 라이브러리로 채택
- **번들 크기 최적화:** 사용하는 아이콘만 포함하여 최적화

### Backend/DB: Supabase
**선정 이유:**
- **서버리스 환경:** 별도의 서버 관리 없이 백엔드 기능 제공
- **실시간 데이터 처리:** Supabase Realtime을 통한 실시간 업데이트 지원
- **Row Level Security (RLS):** 데이터베이스 레벨에서의 보안 정책 적용
- **PostgreSQL 기반:** 강력한 관계형 데이터베이스 기능 활용
- **인증 시스템:** 내장된 인증 기능으로 빠른 사용자 관리 구현

### Package Manager: pnpm
**선정 이유:**
- **설치 속도:** npm/yarn 대비 빠른 패키지 설치 속도
- **디스크 효율성:** 하드 링크를 통한 중복 제거로 디스크 공간 절약
- **엄격한 의존성 관리:** `node_modules` 구조를 통한 더 엄격한 의존성 해결
- **모노레포 지원:** `pnpm-workspace.yaml`을 통한 워크스페이스 관리

### AI Tooling: Cursor (v0 UI 이식 및 Vibe Coding 전략)
**선정 이유:**
- **v0 UI 이식:** v0.dev에서 생성된 UI 컴포넌트를 프로젝트에 빠르게 이식
- **Vibe Coding:** AI와의 협업을 통한 빠른 프로토타이핑 및 개발 속도 향상
- **컨텍스트 인식:** 프로젝트 규칙 및 기획서를 이해한 코드 생성
- **자동 문서화:** 히스토리 로깅 규칙을 통한 자동 문서화 지원

---

## 3. 초기 환경 구축 내역

### 3.1 Boilerplate 설정

#### Next.js 기본 구조 세팅
```
build-high/
├── app/                    # Next.js App Router 페이지
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   ├── login/              # 로그인 페이지
│   └── posts/              # 게시글 관련 페이지
│       ├── [id]/           # 상세 페이지 (동적 라우팅)
│       └── new/            # 작성 페이지
├── components/             # React 컴포넌트
│   ├── common/             # 공통 컴포넌트 (Header, Footer)
│   ├── posts/              # 게시글 관련 컴포넌트
│   └── ui/                 # 원자 컴포넌트 (Button, Badge, Card 등)
├── lib/                    # 유틸리티 및 데이터 로직
│   ├── utils.ts            # 스타일 유틸리티 (cn 함수)
│   └── data.ts             # 데이터 타입 및 더미 데이터
└── public/                 # 정적 파일
```

#### 폴더 구조 확립
- **`lib/`**: 유틸리티 함수 및 데이터 로직 관리
- **`components/`**: 재사용 가능한 React 컴포넌트
  - `common/`: 전역에서 사용되는 공통 컴포넌트
  - `posts/`: 게시글 도메인 관련 컴포넌트
  - `ui/`: 디자인 시스템의 원자 컴포넌트
- **`types/`**: TypeScript 타입 정의 (향후 확장 예정)

### 3.2 Design Assets

#### v0.dev를 통한 초기 UI 설계
- **디자인 시스템 기반:** v0.dev에서 생성된 UI 컴포넌트를 참고하여 디자인 시스템 구축
- **컴포넌트 자재 확보:** `tmp-vo/` 폴더에 v0 기반 UI 컴포넌트 보관
  - 50개 이상의 UI 컴포넌트 (Button, Card, Dialog, Toast 등)
  - Radix UI 기반의 접근성 우선 컴포넌트
  - Tailwind CSS로 스타일링된 모던한 디자인

#### 디자인 토큰 설정
- **색상 시스템:** `tailwind.config.ts`에 정의된 색상 팔레트
  - Primary: 보라색 (`#C084FC`)
  - Background/Foreground: 다크모드 대응
  - Card, Popover 등 컴포넌트별 색상 변수
- **타이포그래피:** Geist Sans, Geist Mono 폰트 적용
- **간격 시스템:** Tailwind의 기본 간격 시스템 활용

### 3.3 Project Rules: AI 협업 규칙 수립

`.cursor/rules/` 폴더에 AI 파트너와의 협업을 위한 규칙 파일들을 생성하여 프로젝트 일관성을 유지합니다.

#### 규칙 파일 구조
```
.cursor/rules/
├── 000-project-core.mdc          # 프로젝트 핵심 원칙 (PRD/FLOW 준수)
├── 100-frontend-style.mdc.mdc    # UI/UX 디자인 시스템 규칙
├── 200-nextjs-standard.mdc       # Next.js 베스트 프랙티스
├── 300-data-and-types.mdc        # 데이터 및 타입 규칙 (Supabase)
├── 400-code.mdc                  # 코드 작성 가이드라인
└── 500-history-logging.mdc       # 히스토리 로깅 규칙
```

#### 주요 규칙 내용

**000-project-core.mdc (프로젝트 핵심 원칙)**
- 모든 개발의 최우선 순위는 `docs/PRD.md`와 `docs/FLOW.md`
- 코드 생성/수정 전 기획서의 해당 부분 명시 필수
- 유저 인터랙션 로직은 `docs/FLOW.md`의 다이어그램 흐름 절대 준수
- 기획서에 명시되지 않은 기능 임의 추가 금지

**100-frontend-style.mdc.mdc (UI/UX 규칙)**
- 테마 컬러: 보라색 포인트 컬러(`#C084FC`)를 `primary`로 사용
- 디자인 시스템: `rounded-2xl`, `shadow-md`, 파스텔톤 배경
- 컴포넌트: Lucide React 아이콘 사용, `components/ui` 원자 컴포넌트 우선 활용
- 반응형: 모바일 우선(Mobile-First) 레이아웃

**200-nextjs-standard.mdc (Next.js 규칙)**
- 기본적으로 서버 컴포넌트 사용, 필요한 경우에만 `'use client'` 사용
- `next/link`와 `next/navigation` 사용
- 이미지는 `next/image`, 폰트는 `next/font`로 최적화

**300-data-and-types.mdc (데이터 규칙)**
- 모든 데이터 구조는 `types/index.ts`에 정의된 타입 참조 (Any 타입 금지)
- Supabase 클라이언트는 `lib/supabase/client.ts` 사용
- RLS 정책 고려하여 쿼리 작성
- 데이터 삭제 전 사용자 컨펌 과정 필수

**400-code.mdc (코드 가이드라인)**
- `tmp-vo/` 폴더의 내용은 분석만 하고 직접 수정하지 않음
- 새로운 코드 작성 시 참조만 할 뿐 직접 수정 금지

**500-history-logging.mdc (히스토리 로깅)**
- 새로운 라이브러리 설치 또는 시스템 아키텍처 큰 변화 시 기록 필수
- `docs/history/NNN-description.md` 형식으로 작성
- 날짜, 변경 내용, 변경 이유, 관련 이슈/에러 포함

---

## 4. 주요 문서화 현황

### 4.1 docs/PRD.md: 제품 요구사항 정의서

프로젝트의 핵심 기획 문서로, 다음 내용을 포함합니다:

- **프로젝트 개요:** 서비스 명칭, 핵심 가치, 기술 스택, 타겟 유저, 디자인 컨셉
- **주요 기능 및 요구사항:**
  - 메인 대시보드 및 리스트 (통계 대시보드, 카테고리 필터링, 정렬 로직)
  - 모집글 관리 (CRUD: 생성, 조회, 삭제)
- **데이터 아키텍처:** `studies` 테이블 스키마 정의
- **유저 플로우:** 랜딩 → 탐색 → 작성 → 연결
- **엔지니어링 제약 및 품질 관리:**
  - 빈 상태(Empty State) 처리
  - 유효성 검사 규칙
  - 보안 정책 (RLS)

### 4.2 docs/FLOW.md: 유저 시나리오 및 데이터 흐름도

사용자 여정과 데이터 흐름을 시각화한 문서입니다:

- **사용자 여정 다이어그램 (Mermaid):**
  - 메인 페이지 → 모집글 탐색 / 팀원 모집하기
  - 상세 보기 → 작성자 본인 여부에 따른 삭제/연락 버튼 노출
  - 삭제 확인 모달 → API 호출 및 목록 이동
  - 폼 입력 및 검증 → 성공/실패 처리

- **데이터 흐름 시퀀스 다이어그램:**
  - 사용자 → Next.js → Supabase 간의 데이터 흐름
  - 글쓰기 완료 시 INSERT 프로세스
  - 데이터 조회 시 SELECT 프로세스

### 4.3 docs/history/: 프로젝트 히스토리

프로젝트의 주요 변경 사항을 기록하는 폴더입니다:

- **001-initial-setup.md** (본 문서): 프로젝트 초기 설정 내역
- **002-ui-migration-and-dependencies.md**: UI 마이그레이션 및 의존성 추가 내역

---

## 5. 초기 설치된 핵심 의존성

프로젝트 시작 시 설치된 핵심 라이브러리들입니다. (상세 내용은 `002-ui-migration-and-dependencies.md` 참조)

### 스타일 유틸리티
- `clsx` (^2.1.1): 조건부 className 조합
- `tailwind-merge` (^3.4.0): Tailwind CSS 클래스 충돌 해결

### 아이콘
- `lucide-react` (^0.562.0): React용 아이콘 라이브러리

### 프레임워크
- `next` (16.1.4)
- `react` (19.2.3)
- `react-dom` (19.2.3)

### 개발 도구
- `typescript` (^5)
- `tailwindcss` (^4)
- `eslint` (^9)
- `eslint-config-next` (16.1.4)

---

## 6. 다음 단계

1. **Supabase 연동:** 데이터베이스 스키마 생성 및 클라이언트 설정
2. **인증 시스템:** Supabase Auth를 통한 사용자 인증 구현
3. **CRUD 기능 구현:** 모집글 생성, 조회, 삭제 기능 개발
4. **UI 컴포넌트 이식:** `tmp-vo/` 폴더의 컴포넌트를 메인 프로젝트로 점진적 이식
5. **통계 대시보드:** 활성 멤버 수, 진행 중인 프로젝트, 매칭 성공률 데이터 시각화

---

## 참고 사항

- 모든 개발 작업은 `docs/PRD.md`와 `docs/FLOW.md`를 최우선으로 준수합니다.
- AI 파트너와의 협업 시 `.cursor/rules/` 폴더의 규칙을 참고하여 일관된 코드를 생성합니다.
- 중요한 변경 사항은 반드시 `docs/history/` 폴더에 기록합니다.
- `tmp-vo/` 폴더는 참고용이며, 직접 수정하지 않습니다.
