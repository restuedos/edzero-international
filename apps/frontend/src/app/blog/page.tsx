import { BlogPage } from "@/features/blog/BlogPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Blog",
    description: "Cerita dan aktivitas sehari-hari LPK IJEF CORP.",
    path: "/blog",
  });
}

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  return <BlogPage category={params.category} />;
}
