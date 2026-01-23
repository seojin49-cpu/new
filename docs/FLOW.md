# 🌊 Build-High 서비스 흐름도

## 1. 사용자 여정 및 기능 로직
```mermaid
graph TD
    A[시작: 메인 페이지 /main] --> B{사용자 의도}
    B -- 모집글 탐색 --> C[목록 페이지 /posts]
    B -- 팀원 모집하기 --> D[작성 페이지 /posts/new]
    
    C --> E[상세 보기 /posts/id]
    E --> F{작성자 본인?}
    F -- Yes --> G[삭제 버튼 노출]
    F -- No --> H[연락하기 버튼 노출]
    
    G --> I[삭제 확인 모달]
    I -- 확정 --> J[API 호출 및 목록 이동]
    
    D --> K[폼 입력 및 검증]
    K -- 성공 --> L[데이터 저장 및 상세 이동]
    K -- 실패 --> M[에러 메시지 표시]
```

## 2. 데이터 흐름 (Sequence Diagram)
```mermaid
sequenceDiagram
    participant User as 사용자 (Client)
    participant NextJS as Next.js (Frontend)
    participant Supabase as Supabase (Backend/DB)

    User->>NextJS: 글쓰기 완료 클릭
    NextJS->>NextJS: 클라이언트 측 유효성 검사
    NextJS->>Supabase: INSERT row (title, summary, tags...)
    Supabase-->>NextJS: Success (UUID 생성)
    NextJS->>User: 상세 페이지로 리다이렉트
    
    Note over User, Supabase: 데이터 조회 시
    NextJS->>Supabase: SELECT * FROM studies ORDER BY created_at DESC
    Supabase-->>NextJS: Data Array 반환
    NextJS->>User: UI 렌더링 (PostCard 리스트)


```