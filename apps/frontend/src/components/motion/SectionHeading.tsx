"use client";

import type { ReactNode } from "react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  inverse?: boolean;
  align?: "left" | "center";
  className?: string;
  delay?: number;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
  align = "left",
  className,
  delay = 0,
}: SectionHeadingProps) {
  return (
    <InViewSlideUp
      delay={delay}
      className={cn(
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      <p className={inverse ? "eyebrow-inverse" : "eyebrow"}>{eyebrow}</p>
      <CoverRevealTitle
        as="h2"
        className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </CoverRevealTitle>
      {description ? (
        <p
          className={cn(
            "mt-4 leading-7",
            inverse ? "text-secondary-foreground/85" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </InViewSlideUp>
  );
}
