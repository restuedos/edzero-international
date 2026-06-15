import { ArticleCard } from "@/components/cards/ArticleCard";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { getArticles } from "@/lib/api/articles";
import { getNewsCategoryOptions, getAllCategoryLabel, resolveCategoryParam } from "@/lib/i18n/article-categories";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

interface NewsPageProps {
  category?: string;
  search?: string;
}

export async function NewsPage({ category, search }: NewsPageProps) {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const categoryOptions = getNewsCategoryOptions(locale);
  const categorySlug = resolveCategoryParam(category);

  const articles = await getArticles({
    category: categorySlug,
    search,
  });

  return (
    <>
      <PageHero
        eyebrow={t.news.eyebrow}
        title={t.news.title}
        description={t.news.description}
      />

      <section className="section-padding">
        <Container>
          <form className="grid gap-4 md:grid-cols-[1fr_auto]">
            <Input
              name="search"
              placeholder={t.news.searchPlaceholder}
              defaultValue={search}
            />
            <button
              type="submit"
              className="h-11 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              {t.common.search}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={search ? `/news?search=${encodeURIComponent(search)}` : "/news"}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                !categorySlug
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {getAllCategoryLabel(locale)}
            </a>
            {categoryOptions.map(({ key, label }) => {
              const params = new URLSearchParams();
              params.set("category", key);
              if (search) params.set("search", search);
              const isActive = categorySlug === key;

              return (
                <a
                  key={key}
                  href={`/news?${params.toString()}`}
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
            {articles.map((article) => (
              <ArticleCard key={article.documentId} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
