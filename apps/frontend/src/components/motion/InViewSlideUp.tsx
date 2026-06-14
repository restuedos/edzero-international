"use client";

import type { ReactNode } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils/cn";

interface InViewSlideUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function InViewSlideUp({
  children,
  className,
  delay = 0,
  once = true,
}: InViewSlideUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-5%" });

  return (
    <div
      ref={ref}
      className={cn(
        className,
        isInView ? "animate-fade-in-up" : "translate-y-7 opacity-0",
      )}
      style={isInView ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
