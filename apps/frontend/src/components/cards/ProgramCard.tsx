"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { resolveMediaUrl } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import type { ProgramItem } from "@/types";

interface ProgramCardProps {
  program: ProgramItem;
  index?: number;
  variant?: "default" | "featured";
  onSelect?: () => void;
}

export function ProgramCard({ program, index, variant = "default", onSelect }: ProgramCardProps) {
  const { t } = useI18n();
  const isFeatured = variant === "featured";
  const thumbUrl = resolveMediaUrl(program.thumbnail ?? program.coverImage);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl",
        isFeatured ? "p-8 sm:p-10" : "p-6",
        isFeatured && "bg-secondary text-secondary-foreground border-secondary",
      )}
    >
      {thumbUrl ? (
        <div className="relative -mx-6 -mt-6 mb-4 aspect-[16/10] overflow-hidden sm:-mx-8 sm:-mt-8">
          <Image
            src={thumbUrl}
            alt={program.thumbnail?.alternativeText || program.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      {index ? (
        <span
          className={cn(
            "font-display text-5xl font-bold leading-none",
            isFeatured ? "text-white/15" : "text-primary/15",
          )}
        >
          {String(index).padStart(2, "0")}
        </span>
      ) : null}

      <Badge
        className={cn(
          "mt-4",
          isFeatured && "bg-primary/20 text-primary-soft hover:bg-primary/30",
        )}
      >
        {program.category}
      </Badge>

      <h3
        className={cn(
          "mt-4 font-display font-bold tracking-tight",
          isFeatured ? "text-2xl sm:text-3xl" : "text-xl",
        )}
      >
        {program.title}
      </h3>

      {program.excerpt ? (
        <p
          className={cn(
            "mt-3 flex-1 text-sm leading-7",
            isFeatured ? "text-secondary-foreground/80" : "text-muted-foreground",
          )}
        >
          {program.excerpt}
        </p>
      ) : null}

      <button
        type="button"
        onClick={onSelect}
        className={cn(
          "mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors",
          isFeatured
            ? "text-primary-soft hover:text-white"
            : "text-primary hover:text-primary/80",
        )}
      >
        {t.home.programs.viewDetail}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <div
        className={cn(
          "pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full blur-2xl transition-opacity",
          isFeatured ? "bg-primary/30 opacity-100" : "bg-primary/10 opacity-0 group-hover:opacity-100",
        )}
      />
    </article>
  );
}
