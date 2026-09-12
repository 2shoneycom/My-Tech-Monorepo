import BlogCategoryPage from "../../../../src/views/BlogCategoryPage";

interface PageProps {
  params: Promise<{ category: string }>;
}

export default async function Page({ params }: PageProps) {
  const { category } = await params;
  return <BlogCategoryPage category={category} locale="en" />;
}
