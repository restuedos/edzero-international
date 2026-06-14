"use client";

import type { ReactNode } from "react";
import { Children, Fragment } from "react";
import { cn } from "@/lib/utils/cn";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  /** Duplicate content within each loop segment so the track fills wide screens */
  repeat?: number;
}

function repeatChildren(children: ReactNode, repeat: number) {
  const items = Children.toArray(children);

  return Array.from({ length: repeat }).flatMap((_, repeatIndex) =>
    items.map((child, index) => <Fragment key={`${repeatIndex}-${index}`}>{child}</Fragment>),
  );
}

export function Marquee({
  children,
  className,
  reverse = false,
  duration = 28,
  repeat = 4,
}: MarqueeProps) {
  const segment = repeatChildren(children, repeat);

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max will-change-transform",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8">{segment}</div>
        <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8" aria-hidden>
          {segment}
        </div>
      </div>
    </div>
  );
}
