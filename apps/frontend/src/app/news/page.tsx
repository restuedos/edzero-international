import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { NewsPage } from "@/features/news/NewsPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const t = getMessages(await getRequestLocale());
  return createPageMetadata({
    title: t.news.title,
    description: t.news.description,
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
