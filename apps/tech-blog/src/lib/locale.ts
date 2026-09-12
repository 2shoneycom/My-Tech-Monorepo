export type Locale = "ko" | "en";
export const DEFAULT_LOCALE: Locale = "ko";

// 기본 언어(ko)는 지금까지의 URL을 그대로 유지하고, en만 "/en" 접두사를 붙인다.
// 예: localizedPath("/post/foo", "en") -> "/en/post/foo"
//     localizedPath("/", "en")         -> "/en"
export function localizedPath(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return path;
  if (path === "/") return "/en";
  return `/en${path}`;
}
