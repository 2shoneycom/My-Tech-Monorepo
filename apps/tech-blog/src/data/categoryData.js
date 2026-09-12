const researchAreaData = [
  {
    id: "Web",
    icon: "/images/web_icon.png",
    title: "Web",
    description: {
      ko: "웹 프로젝트를 진행하며 연구한 프론트엔드/백엔드를 아우르는 전반적인 웹 지식 및 경험을 기술합니다.",
      en: "Frontend and backend web knowledge and experience gathered while building web projects.",
    },
    path: "/blog/web",
  },
  {
    id: "Algorithm",
    icon: "/images/algorithm_icon.png",
    title: "Algorithm",
    description: {
      ko: "효율적인 문제 해결을 위한 알고리즘 설계와 복잡도 분석 기록입니다.",
      en: "Notes on algorithm design and complexity analysis for efficient problem solving.",
    },
    path: "/blog/algorithm",
  },
  {
    id: "Developments",
    icon: "/images/developments_icon.png",
    title: "Developments",
    description: {
      ko: "모노레포 관리, 버전 관리 등 소프트웨어 공학적 접근법을 다룹니다.",
      en: "Covers software engineering practices like monorepo management and version control.",
    },
    path: "/blog/developments",
  },
];

const extraCategoryData = [
  {
    id: "Projects",
    icon: "/images/essay_icon.png",
    title: "Projects",
    description: {
      ko: "프로젝트를 통해 배운 것들을 정리합니다",
      en: "A collection of things learned through side projects.",
    },
    path: "/projects",
  },
  {
    id: "Essay",
    icon: "/images/essay_icon.png",
    title: "Essay",
    description: {
      ko: "개발 이야기를 다루는 공간입니다",
      en: "A space for stories about development.",
    },
    path: "/essay",
  },
];

// locale에 맞는 description을 고르고, path에 locale prefix(/en)를 붙여 link를 만든다.
// (localizedPath를 쓰지 않는 이유: 이 파일은 .js라 별도 헬퍼 없이 가볍게 처리)
function localize(item, locale) {
  return {
    ...item,
    description: item.description[locale] ?? item.description.ko,
    link: locale === "en" ? `/en${item.path}` : item.path,
  };
}

export function getCategoryData(locale = "ko") {
  return {
    researchAreaData: researchAreaData.map((item) => localize(item, locale)),
    extraCategoryData: extraCategoryData.map((item) => localize(item, locale)),
  };
}

// 하위 호환: locale 없이 바로 쓰던 기존 코드가 있다면 한국어 기본값으로 동작
export default getCategoryData("ko");
