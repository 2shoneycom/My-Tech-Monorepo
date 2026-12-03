/** @type {import('next').NextConfig} */
const nextConfig = {
  // 모노레포 내의 패키지 이름들을 여기에 추가합니다.
  transpilePackages: [
    "@sean/articlePage-main",
    "@sean/custom-carousel",
    "@sean/featured-news",
    "@sean/footer-type-a",
    "@sean/from-the-blog",
    "@sean/hero-slide",
    "@sean/hero-static-type-a",
    "@sean/hero-static-type-b",
    "@sean/promo-a",
    "@sean/promo-f",
    "@sean/research-area",
    "@sean/header-type-a",
    "@sean/searchlandingpage-main",
    "@sean/section-publications",
  ],
  reactStrictMode: true,
  // Next 16 dev 서버는 localhost 외의 origin에서 오는 HMR/dev 리소스 요청을 막는다.
  // 같은 와이파이의 다른 기기(폰 등)에서 내부망 IP로 접속해 테스트할 수 있도록 허용.
  allowedDevOrigins: ["192.168.0.26"],
  // 파일 기반 콘텐츠(content/posts/*.md)가 서버리스 빌드 결과물에서
  // 누락되지 않도록 명시적으로 포함시킨다.
  outputFileTracingIncludes: {
    "/**": ["./content/posts/**"],
  },
};

module.exports = nextConfig;