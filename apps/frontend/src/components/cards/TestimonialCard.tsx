import Image from "next/image";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { resolveMediaUrl } from "@/lib/api/client";
import type { TestimonialItem } from "@/types";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  variant?: "default" | "inverse";
  centered?: boolean;
}

export function TestimonialCard({
  testimonial,
  variant = "default",
  centered = false,
}: TestimonialCardProps) {
  const isInverse = variant === "inverse";
  const photoUrl = resolveMediaUrl(testimonial.photo);

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-[2rem] border p-8 transition-all hover:-translate-y-0.5 sm:p-10",
        centered && "text-center",
        isInverse
          ? "border-white/10 bg-white/5 hover:border-primary/30"
          : "border-border bg-card hover:shadow-lg",
      )}
    >
      <Quote
        className={cn(
          "h-8 w-8",
          centered && "mx-auto",
          isInverse ? "text-primary-soft/80" : "text-primary/70",
        )}
      />
      {photoUrl ? (
        <div
          className={cn(
            "relative mt-4 h-14 w-14 overflow-hidden rounded-full border border-white/15",
            centered && "mx-auto",
          )}
        >
          <Image
            src={photoUrl}
            alt={testimonial.photo?.alternativeText || testimonial.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
      ) : null}
      <p
        className={cn(
          "mt-4 text-sm leading-7 sm:text-base sm:leading-8",
          centered && "mx-auto max-w-2xl",
          isInverse ? "text-white/80" : "text-muted-foreground",
        )}
      >
        {testimonial.content}
      </p>
      <div className={cn("mt-6 border-t border-white/10 pt-6", centered && "mx-auto max-w-md")}>
        <p className={cn("font-semibold", isInverse ? "text-white" : "text-foreground")}>
          {testimonial.name}
        </p>
        {testimonial.company ? (
          <p className={cn("text-sm", isInverse ? "text-white/50" : "text-muted-foreground")}>
            {testimonial.company}
          </p>
        ) : null}
      </div>
    </article>
  );
}
