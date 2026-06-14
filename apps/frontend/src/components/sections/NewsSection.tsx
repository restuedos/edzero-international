import { NewsSectionClient } from "@/components/sections/NewsSectionClient";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleItem } from "@/types";

interface NewsSectionProps {
  articles: ArticleItem[];
  locale: Locale;
}

export function NewsSection({ articles, locale }: NewsSectionProps) {
  return <NewsSectionClient key={locale} articles={articles} />;
}
