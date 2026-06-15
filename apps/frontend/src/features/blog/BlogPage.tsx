import { ArticleCard } from "@/components/cards/ArticleCard";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/container";
import { getArticles } from "@/lib/api/articles";
import {
  BLOG_CATEGORIES,
  getAllCategoryLabel,
  getBlogCategoryOptions,
  isArticleCategory,
  resolveCategoryParam,
} from "@/lib/i18n/article-categories";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

interface BlogPageProps {
  category?: string;
}

export async function BlogPage({ category }: BlogPageProps) {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const categoryOptions = getBlogCategoryOptions(locale);
  const categorySlug = resolveCategoryParam(category);

  const articles = await getArticles({
    category: categorySlug,
  });

  const blogArticles = articles.filter(
    (article) =>
      article.category &&
      isArticleCategory(article.category) &&
      BLOG_CATEGORIES.includes(article.category),
  );

  const displayArticles = categorySlug
    ? articles.filter((article) => article.category === categorySlug)
    : blogArticles;

  return (
    <>
      <PageHero eyebrow={t.blog.eyebrow} title={t.blog.title} description={t.blog.description} />

      <section className="section-padding">
        <Container>
          <div className="flex flex-wrap gap-3">
            <a
              href="/blog"
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                !categorySlug
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {getAllCategoryLabel(locale)}
            </a>
            {categoryOptions.map(({ key, label }) => {
              const isActive = categorySlug === key;

              return (
                <a
                  key={key}
                  href={`/blog?category=${key}`}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {displayArticles.map((article) => (
              <ArticleCard key={article.documentId} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
