import Link from 'next/link';
import styles from "../css/languageToggle.module.css";

// locale과 현재 경로(pathname)를 받아 "다른 언어로 본 같은 페이지"의 경로를 계산한다.
// ko -> en: 그냥 앞에 /en을 붙인다.
// en -> ko: 맨 앞의 /en만 떼어낸다 (나머지 경로는 그대로 유지).
function otherLocaleHref(locale, pathname) {
  if (locale === "en") {
    const stripped = pathname.replace(/^\/en/, "");
    return stripped === "" ? "/" : stripped;
  }
  return pathname === "/" ? "/en" : `/en${pathname}`;
}

// 표시 방식(반응형으로 숨길지 등)은 사용되는 위치(데스크톱 nav vs 모바일 햄버거)에
// 따라 다르므로 부모가 className으로 제어한다.
function LanguageToggle({ locale, pathname, className }) {
  const href = otherLocaleHref(locale, pathname);
  const label = locale === "en" ? "한국어" : "EN";

  return (
    <Link className={`${styles.LanguageToggle} ${className || ''}`} href={href} aria-label="Switch language">
      {label}
    </Link>
  );
}

export default LanguageToggle;
