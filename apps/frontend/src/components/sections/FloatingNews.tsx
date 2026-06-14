"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { resolveMediaUrl } from "@/lib/api/client";
import type { ArticleItem } from "@/types";

interface FloatingNewsProps {
  article?: ArticleItem | null;
}

const ENABLED = process.env.NEXT_PUBLIC_ENABLE_FLOATING_NEWS === "true";

export function FloatingNews({ article }: FloatingNewsProps) {
  if (!ENABLED || !article) return null;

  const thumbUrl = resolveMediaUrl(article.thumbnail);

  return (
    <Link
      href={`/news/${article.slug}`}
      className="fixed bottom-6 left-4 z-40 w-[min(92vw,220px)] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl transition-transform hover:-translate-y-1 sm:left-6"
    >
      <div className="relative h-28 bg-muted">
        {thumbUrl ? (
          <Image
            src={thumbUrl}
            alt={article.thumbnail?.alternativeText || article.title}
            fill
            className="object-cover"
            sizes="220px"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-secondary text-xs font-semibold text-white">
            IJEF
          </div>
        )}
      </div>
      <div className="bg-primary px-4 py-3 text-xs font-semibold text-primary-foreground">
        <span className="line-clamp-2">{article.title}</span>
        <ArrowUpRight className="mt-1 h-4 w-4" />
      </div>
    </Link>
  );
}
