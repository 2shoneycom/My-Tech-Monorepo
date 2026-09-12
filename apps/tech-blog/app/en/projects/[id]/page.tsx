import ProjectDetailPage from "../../../../src/views/ProjectDetailPage";
import { loadAllProjects } from "../../../../src/api/projects";

interface PageProps {
  params: Promise<{ id: string }>;
}

// 빌드 시 모든 프로젝트 경로를 정적 생성한다 (SSG)
export function generateStaticParams() {
  return loadAllProjects("en").map((project) => ({ id: project.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <ProjectDetailPage id={id} locale="en" />;
}
