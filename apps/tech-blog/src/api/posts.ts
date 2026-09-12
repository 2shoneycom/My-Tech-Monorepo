import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderContent } from "../lib/markdown";
import { type Locale, DEFAULT_LOCALE } from "../lib/locale";

// 파일 기반 콘텐츠: apps/tech-blog/content/posts/*.md
// 각 파일은 frontmatter(메타데이터) + 본문으로 구성된다.
// 한국어(기본)가 원본이고, 영문 번역이 있는 글은 같은 이름에 .en.md가 붙는다.
// 예: vite가-뭐길래.md (ko, 원본) / vite가-뭐길래.en.md (en, 번역이 있을 때만)
const POSTS_DIR = path.join(process.cwd(), "content/posts");

export interface PostMeta {
  id: string;
  category: string;
  tag: string[];
  title: string;
  subTitle: string;
  author: string;
  date: string;
  readDuration: number;
  thumbnail: string;
  featured: boolean;
}

export interface Post extends PostMeta {
  content: string;
}

interface RawPost {
  data: Record<string, unknown>;
  content: string;
}

// locale='en'이고 번역 파일(.en.md)이 있으면 그걸, 없으면 한국어 원본으로 폴백한다.
function readAllRaw(locale: Locale = DEFAULT_LOCALE): RawPost[] {
  const koFiles = fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".md") && !file.endsWith(".en.md"));

  return koFiles.map((file) => {
    const enFile = file.replace(/\.md$/, ".en.md");
    const useEn = locale === "en" && fs.existsSync(path.join(POSTS_DIR, enFile));
    const targetFile = useEn ? enFile : file;
    return matter(fs.readFileSync(path.join(POSTS_DIR, targetFile), "utf8"));
  });
}

function toMeta(data: Record<string, unknown>): PostMeta {
  return {
    id: String(data.id),
    category: String(data.category),
    tag: Array.isArray(data.tag) ? (data.tag as string[]) : [],
    title: String(data.title),
    subTitle: data.subTitle ? String(data.subTitle) : "",
    author: String(data.author),
    date: String(data.date),
    readDuration: Number(data.readDuration) || 0,
    thumbnail: String(data.thumbnail ?? ""),
    featured: data.featured === true,
  };
}

function getAllPostsMeta(locale: Locale = DEFAULT_LOCALE): PostMeta[] {
  return readAllRaw(locale)
    .map((post) => toMeta(post.data))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function loadAllPosts(locale: Locale = DEFAULT_LOCALE): PostMeta[] {
  return getAllPostsMeta(locale);
}

export function loadPostsByCategory(category: string, locale: Locale = DEFAULT_LOCALE): PostMeta[] {
  return getAllPostsMeta(locale).filter((post) => post.category.toLowerCase() === category.toLowerCase());
}

// 여러 카테고리에 걸친 게시글 로드 (예: "Blog" 메뉴에 속한 Web/Algorithm/Developments)
export function loadPostsByCategories(categories: string[], locale: Locale = DEFAULT_LOCALE): PostMeta[] {
  const lowerCategories = categories.map((category) => category.toLowerCase());
  return getAllPostsMeta(locale).filter((post) => lowerCategories.includes(post.category.toLowerCase()));
}

// id로 게시글 가져오기 (상세 페이지용 — 본문까지 렌더링)
export async function getPostById(id: string, locale: Locale = DEFAULT_LOCALE): Promise<Post> {
  const decodedId = decodeURIComponent(id);
  const found = readAllRaw(locale).find((post) => String(post.data.id) === decodedId);

  if (!found) {
    throw new Error("게시글을 찾을 수 없습니다");
  }

  return {
    ...toMeta(found.data),
    content: await renderContent(found.content),
  };
}
