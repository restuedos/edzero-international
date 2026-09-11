import { NewsPage } from "@/features/news/NewsPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Berita",
    description: "Berita dan artikel resmi EDZero International.",
    path: "/news",
  });
}

interface PageProps {
  searchParams: Promise<{ category?: string; search?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  return <NewsPage category={params.category} search={params.search} />;
}
