import { NewsDetailPage } from "@/features/news/NewsDetailPage";
import { getArticleBySlug } from "@/lib/api/articles";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { createPageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  const t = getMessages(await getRequestLocale());

  return createPageMetadata({
    title: article?.seoTitle || article?.title || t.news.title,
    description: article?.seoDescription || article?.excerpt || undefined,
    path: `/news/${slug}`,
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <NewsDetailPage slug={slug} />;
}
