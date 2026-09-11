"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { resolveMediaUrl } from "@/lib/api/client";
import {
  getAllCategoryLabel,
  getCategoryLabel,
  getNewsCategoryOptions,
  type ArticleCategory,
} from "@/lib/i18n/article-categories";
import { cn } from "@/lib/utils/cn";
import type { ArticleItem } from "@/types";

interface NewsSectionClientProps {
  articles: ArticleItem[];
}

export function NewsSectionClient({ articles }: NewsSectionClientProps) {
  const { t, locale } = useI18n();
  const news = t.home.news;
  const categoryOptions = getNewsCategoryOptions(locale);
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | "all">("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return articles;
    return articles.filter((article) => article.category === activeCategory);
  }, [articles, activeCategory]);

  const featured = filtered[0];
  const rest = filtered.slice(1, 5);

  return (
    <section id="news" className="section-muted scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={news.eyebrow}
            title={news.title}
            description={news.description}
            className="max-w-3xl"
          />
          <Link
            href="/news"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90 lg:self-auto"
          >
            {news.viewAll}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:gap-10">
          <InViewSlideUp delay={0.05} className="lg:w-56 shrink-0">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {t.news.categoryLabel}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors lg:rounded-none lg:px-0 lg:py-1.5",
                    activeCategory === "all"
                      ? "bg-primary text-primary-foreground lg:bg-transparent lg:text-foreground lg:underline lg:decoration-primary lg:decoration-2 lg:underline-offset-4"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground lg:border-0 lg:bg-transparent",
                  )}
                >
                  {getAllCategoryLabel(locale).toUpperCase()}
                </button>
              </li>
              {categoryOptions.map(({ key, label }) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(key)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors lg:rounded-none lg:px-0 lg:py-1.5",
                      activeCategory === key
                        ? "bg-primary text-primary-foreground lg:bg-transparent lg:text-foreground lg:underline lg:decoration-primary lg:decoration-2 lg:underline-offset-4"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground lg:border-0 lg:bg-transparent",
                    )}
                  >
                    {label.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
          </InViewSlideUp>

          <div className="min-w-0 flex-1 space-y-6">
            {featured ? (
              <InViewSlideUp delay={0.08}>
                <Link
                  href={`/news/${featured.slug}`}
                  className="group relative block overflow-hidden rounded-[2rem] bg-secondary shadow-lg"
                >
                  <div className="relative aspect-[16/9] sm:aspect-[21/9]">
                    {resolveMediaUrl(featured.thumbnail) ? (
                      <Image
                        src={resolveMediaUrl(featured.thumbnail)!}
                        alt={featured.thumbnail?.alternativeText || featured.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 70vw"
                        priority
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-secondary text-white/40">
                        EDZero
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                      {featured.category ? (
                        <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                          {getCategoryLabel(locale, featured.category)}
                        </span>
                      ) : null}
                      <p className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                        {featured.title}
                      </p>
                      {featured.publishedAt ? (
                        <p className="mt-2 text-sm text-white/70">
                          {new Date(featured.publishedAt).toISOString().slice(0, 10).replace(/-/g, ".")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Link>
              </InViewSlideUp>
            ) : null}

            {rest.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {rest.map((article, index) => {
                  const thumbUrl = resolveMediaUrl(article.thumbnail);
                  const date = article.publishedAt
                    ? new Date(article.publishedAt).toISOString().slice(0, 10).replace(/-/g, ".")
                    : "";

                  return (
                    <InViewSlideUp key={article.documentId} delay={0.12 + index * 0.05}>
                      <Link
                        href={`/news/${article.slug}`}
                        className="group flex gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md sm:p-5"
                      >
                        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-28 sm:w-32">
                          {thumbUrl ? (
                            <Image
                              src={thumbUrl}
                              alt={article.thumbnail?.alternativeText || article.title}
                              fill
                              className="object-cover transition-transform group-hover:scale-105"
                              sizes="128px"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                              EDZero
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 py-1">
                          <p className="text-xs text-muted-foreground">{date}</p>
                          <p className="mt-1 font-medium leading-7 text-foreground group-hover:text-primary">
                            {article.title}
                          </p>
                        </div>
                      </Link>
                    </InViewSlideUp>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
