export interface Post {
  id: string;
  title: string;
  summary: string;
  category: string;
  created_at: string;
  subject: string;
  day_of_week: string;
  location: string;
  duration: string;
  contact_method: string;
}

export const dummyPosts: Post[] = [
  {
    id: "1",
    title: "React 스터디원 모집합니다",
    summary: "함께 리액트 공식 문서를 읽고 프로젝트를 만들어볼 분들을 찾습니다. 초보자도 환영해요!",
    category: "프로젝트",
    created_at: "2026-01-20",
    subject: "React / Next.js",
    day_of_week: "토요일",
    location: "강남역 스터디카페",
    duration: "3개월",
    contact_method: "오픈카톡",
  },
  {
    id: "2",
    title: "알고리즘 스터디 같이 해요",
    summary: "매주 백준 문제 5개씩 풀고 코드 리뷰하는 스터디입니다. 취업 준비하시는 분들 환영!",
    category: "프로젝트",
    created_at: "2026-01-18",
    subject: "알고리즘",
    day_of_week: "수요일",
    location: "온라인 (디스코드)",
    duration: "2개월",
    contact_method: "디스코드",
  },
  {
    id: "3",
    title: "TypeScript 입문 스터디",
    summary: "자바스크립트는 알지만 타입스크립트는 처음인 분들! 함께 공부해요.",
    category: "프로젝트",
    created_at: "2026-01-15",
    subject: "TypeScript",
    day_of_week: "일요일",
    location: "홍대 카페",
    duration: "1개월",
    contact_method: "이메일",
  },
  {
    id: "4",
    title: "사이드 프로젝트 팀원 구함",
    summary: "커뮤니티 서비스를 만들고 있어요. 프론트엔드 1명, 백엔드 1명 모집합니다.",
    category: "프로젝트",
    created_at: "2026-01-12",
    subject: "풀스택 개발",
    day_of_week: "주말",
    location: "판교",
    duration: "6개월",
    contact_method: "이메일",
  },
  {
    id: "5",
    title: "UI/UX 디자인 스터디",
    summary: "Figma로 실제 서비스 UI를 분석하고 클론 디자인해보는 스터디입니다.",
    category: "프로젝트",
    created_at: "2026-01-10",
    subject: "UI/UX 디자인",
    day_of_week: "금요일",
    location: "온라인 (Zoom)",
    duration: "2개월",
    contact_method: "오픈카톡",
  },
];

export function getPostById(id: string): Post | undefined {
  return dummyPosts.find((post) => post.id === id);
}

export function getAllPosts(): Post[] {
  return dummyPosts;
}
