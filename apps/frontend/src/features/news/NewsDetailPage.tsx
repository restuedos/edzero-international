import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { getArticleBySlug, formatArticleLocaleFallback } from "@/lib/api/articles";
import { resolveMediaUrl } from "@/lib/api/client";
import { getCategoryLabel } from "@/lib/i18n/article-categories";
import { getDateLocale, getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { sanitizeRichTextHtml } from "@/lib/sanitize-html";

interface NewsDetailPageProps {
  slug: string;
}

export async function NewsDetailPage({ slug }: NewsDetailPageProps) {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const { isEnabled: isDraftMode } = await draftMode();
  const article = await getArticleBySlug(slug);

  if (!article) {
    if (isDraftMode) {
      const hasToken = Boolean(process.env.STRAPI_API_TOKEN?.trim());

      return (
        <section className="py-20">
          <Container className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight">{t.preview.articleUnavailable}</h1>
            <p className="mt-4 text-muted-foreground leading-7">
              {hasToken ? t.preview.articleNotFound : t.preview.tokenMissing}
            </p>
          </Container>
        </section>
      );
    }

    notFound();
  }

  const thumbUrl = resolveMediaUrl(article.thumbnail);
  const sanitizedContent = article.content ? sanitizeRichTextHtml(article.content) : "";

  return (
    <section className="py-20">
      <Container className="max-w-4xl">
        <div className="flex flex-col gap-4">
          {isDraftMode ? (
            <p className="text-sm font-semibold text-muted-foreground">← {t.common.backToNews}</p>
          ) : (
            <Link href="/news" className="text-sm font-semibold text-primary hover:underline">
              ← {t.common.backToNews}
            </Link>
          )}
          {article.category ? (
            <Badge>{getCategoryLabel(locale, article.category)}</Badge>
          ) : null}
        </div>
        {article.contentLocale ? (
          <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            {formatArticleLocaleFallback(t.news.localeFallback, article.contentLocale)}
          </p>
        ) : null}
        <h1 className="mt-6 text-4xl font-bold tracking-tight">{article.title}</h1>
        {thumbUrl ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem] border border-border">
            <Image
              src={thumbUrl}
              alt={article.thumbnail?.alternativeText || article.title}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
        ) : null}
        <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
          <span>{article.author || t.common.editorial}</span>
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString(getDateLocale(locale), {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          ) : null}
        </div>
        {article.excerpt ? (
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{article.excerpt}</p>
        ) : null}
        {sanitizedContent ? (
          <div
            className="cms-rich-text mt-10"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        ) : null}
      </Container>
    </section>
  );
}
