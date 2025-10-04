export interface Chapter {
  title: string
  duration: string
}

export interface Lecture {
  id: string
  title: string
  description: string
  price: number
  level: string
  tags: string[]
  image: string
  series: "csharp" | "re"
  prerequisite?: string
  chapters: Chapter[]
}

export interface Bundle {
  id: string
  title: string
  description: string
  discount: number
  image: string
  lectureIds: string[]
  bonusChapters: Chapter[]
}

export const lectureItems: Lecture[] = [
  // C# Winform 시리즈
  {
    id: "csharp-beginner",
    title: "C# Winform 초급",
    description: "C# Winform의 기초부터 차근차근 배워보세요. 운영체제의 기본 개념부터 시작합니다.",
    price: 400000,
    level: "초급",
    tags: ["C#", "Winform", "초보자"],
    image: "/placeholder.svg?height=200&width=350&text=C%23+Winform+초급",
    series: "csharp",
    chapters: [
      { title: "OS 운영체제란?", duration: "45분" },
      { title: "진법의 원리", duration: "30분" },
      { title: "개발 환경 설정", duration: "30분" },
      { title: "C# 기본 문법", duration: "90분" },
      { title: "Winform 컨트롤 기초", duration: "60분" },
      { title: "간단한 계산기 만들기", duration: "45분" },
    ],
  },
  {
    id: "csharp-intermediate",
    title: "C# Winform 중급",
    description: "메모리 연동과 고급 컨트롤 사용법을 배워보세요.",
    price: 550000,
    level: "중급",
    tags: ["C#", "Winform", "메모리연동"],
    image: "/placeholder.svg?height=200&width=350&text=C%23+Winform+중급",
    series: "csharp",
    prerequisite: "csharp-beginner",
    chapters: [
      { title: "C# 메모리 연동 기초", duration: "75분" },
      { title: "메모리 스캔 및 읽기/쓰기", duration: "90분" },
      { title: "메모리 구조 이해", duration: "60분" },
      { title: "ESP란? ESP 구조파악", duration: "80분" },
      { title: "ESP 제작 및 Entity 리스트", duration: "95분" },
      { title: "메모리 덤프 분석", duration: "70분" },
    ],
  },
  {
    id: "csharp-advanced",
    title: "C# Winform 고급",
    description: "자동화 시스템과 데이터베이스 연동을 마스터하세요.",
    price: 700000,
    level: "고급",
    tags: ["C#", "자동화", "데이터베이스"],
    image: "/placeholder.svg?height=200&width=350&text=C%23+Winform+고급",
    series: "csharp",
    prerequisite: "csharp-intermediate",
    chapters: [
      { title: "메모리값 자동화 탐지", duration: "120분" },
      { title: "자동 패치 시스템 구축", duration: "105분" },
      { title: "C# 데이터베이스 연동", duration: "90분" },
      { title: "실시간 모니터링 시스템", duration: "85분" },
      { title: "고급 자동화 알고리즘", duration: "110분" },
    ],
  },
  // 리버스 엔지니어링 시리즈
  {
    id: "re-beginner",
    title: "리버스 엔지니어링 초급",
    description: "리버스 엔지니어링의 기초 개념과 도구 사용법을 배워보세요.",
    price: 550000,
    level: "초급",
    tags: ["리버스엔지니어링", "디버깅", "분석"],
    image: "/placeholder.svg?height=200&width=350&text=리버스+엔지니어링+초급",
    series: "re",
    chapters: [
      { title: "OS 운영체제란?", duration: "45분" },
      { title: "진법의 원리", duration: "30분" },
      { title: "리버스 엔지니어링 개요", duration: "45분" },
      { title: "기본 도구 소개", duration: "60분" },
      { title: "어셈블리 언어 기초", duration: "90분" },
      { title: "디버거 사용법", duration: "75분" },
    ],
  },
  {
    id: "re-intermediate",
    title: "리버스 엔지니어링 중급",
    description: "C# 연동 리버싱과 ESP 제작 기법을 배워보세요.",
    price: 700000,
    level: "중급",
    tags: ["리버스엔지니어링", "C#연동", "ESP"],
    image: "/placeholder.svg?height=200&width=350&text=리버스+엔지니어링+중급",
    series: "re",
    prerequisite: "re-beginner",
    chapters: [
      { title: "C# 메모리 연동 심화", duration: "90분" },
      { title: "고급 메모리 스캔 기법", duration: "85분" },
      { title: "ESP 구조 완전 분석", duration: "100분" },
      { title: "ESP 제작 실전 프로젝트", duration: "120분" },
      { title: "Entity 리스트 관리 시스템", duration: "95분" },
      { title: "동적 메모리 덤프 활용", duration: "80분" },
    ],
  },
  {
    id: "re-advanced",
    title: "리버스 엔지니어링 고급",
    description: "최고 수준의 자동화 리버싱 기법을 마스터하세요.",
    price: 1000000,
    level: "고급",
    tags: ["리버스엔지니어링", "자동화", "고급기법"],
    image: "/placeholder.svg?height=200&width=350&text=리버스+엔지니어링+고급",
    series: "re",
    prerequisite: "re-intermediate",
    chapters: [
      { title: "메모리값 자동화 탐지 고급", duration: "130분" },
      { title: "자동 패치 시스템 고도화", duration: "115분" },
      { title: "리버싱 데이터베이스 연동", duration: "100분" },
      { title: "AI 기반 패턴 인식", duration: "140분" },
      { title: "완전 자동화 시스템 구축", duration: "160분" },
    ],
  },
]

export const bundleItems: Bundle[] = [
  {
    id: "csharp-complete",
    title: "C# Winform 완전정복 패키지",
    description: "초급부터 고급까지 C# Winform의 모든 것을 배우는 완전한 패키지입니다.",
    discount: 0.2,
    image: "/placeholder.svg?height=225&width=400&text=C%23+완전정복+패키지",
    lectureIds: ["csharp-beginner", "csharp-intermediate", "csharp-advanced"],
    bonusChapters: [
      { title: "C# 프로젝트 통합 관리", duration: "60분" },
      { title: "실전 프로젝트 포트폴리오 제작", duration: "90분" },
      { title: "C# 성능 최적화 비법", duration: "75분" },
    ],
  },
  {
    id: "re-complete",
    title: "리버스 엔지니어링 마스터 패키지",
    description: "리버스 엔지니어링의 모든 단계를 마스터하는 전문가 과정입니다.",
    discount: 0.15,
    image: "/placeholder.svg?height=225&width=400&text=리버스+엔지니어링+마스터",
    lectureIds: ["re-beginner", "re-intermediate", "re-advanced"],
    bonusChapters: [
      { title: "리버싱 도구 커스터마이징", duration: "80분" },
      { title: "고급 안티 디버깅 우회", duration: "100분" },
      { title: "상용 프로그램 분석 실습", duration: "120분" },
    ],
  },
  {
    id: "programming-master",
    title: "프로그래밍 전문가 패키지",
    description: "C# 개발과 리버스 엔지니어링을 모두 배우는 최고의 패키지입니다.",
    discount: 0.25,
    image: "/placeholder.svg?height=225&width=400&text=프로그래밍+전문가+패키지",
    lectureIds: [
      "csharp-beginner",
      "csharp-intermediate",
      "csharp-advanced",
      "re-beginner",
      "re-intermediate",
      "re-advanced",
    ],
    bonusChapters: [
      { title: "C#과 리버싱 통합 프로젝트", duration: "150분" },
      { title: "자동화 도구 개발 마스터클래스", duration: "180분" },
      { title: "상용 수준 ESP 개발", duration: "200분" },
      { title: "데이터베이스 기반 분석 시스템", duration: "120분" },
      { title: "AI 연동 자동화 시스템", duration: "160분" },
    ],
  },
]
