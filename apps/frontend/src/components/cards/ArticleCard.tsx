"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { getCategoryLabel } from "@/lib/i18n/article-categories";
import { resolveMediaUrl } from "@/lib/api/client";
import type { ArticleItem } from "@/types";

interface ArticleCardProps {
  article: ArticleItem;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { t, dateLocale, locale } = useI18n();
  const thumbUrl = resolveMediaUrl(article.thumbnail);
  const categoryLabel = article.category ? getCategoryLabel(locale, article.category) : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg">
      {thumbUrl ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={thumbUrl}
            alt={article.thumbnail?.alternativeText || article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {categoryLabel ? <Badge>{categoryLabel}</Badge> : null}
        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground">
          {article.title}
        </h3>
        {article.excerpt ? (
          <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
        ) : null}
        <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
          <span>{article.author || t.common.editorial}</span>
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString(dateLocale)}
            </time>
          ) : null}
        </div>
      </div>
      <Link
        href={`/news/${article.slug}`}
        className="flex items-center justify-between border-t border-border px-6 py-4 text-sm font-semibold text-primary transition-colors group-hover:bg-primary/5 sm:px-8"
      >
        {t.common.readMore}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}
