import PostDetailPage from "../../../../src/views/PostDetailPage";
import { loadAllPosts } from "../../../../src/api/posts";

interface PageProps {
  params: Promise<{ id: string }>;
}

// 빌드 시 모든 게시글 경로를 정적 생성한다 (SSG)
export function generateStaticParams() {
  return loadAllPosts("en").map((post) => ({ id: post.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <PostDetailPage id={id} locale="en" />;
}
