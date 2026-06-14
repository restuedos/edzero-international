"use client";

import type { ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface CoverRevealProps {
  children: ReactNode;
  className?: string;
}

export function CoverReveal({ children, className }: CoverRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isInView) return;
    const timer = window.setTimeout(() => setDone(true), 2500);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {children}
      {!done ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 origin-left bg-primary"
          initial={{ scaleX: 1 }}
          animate={isInView ? { scaleX: 0 } : undefined}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => isInView && setDone(true)}
          aria-hidden
        />
      ) : null}
    </div>
  );
}

interface CoverRevealTitleProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function CoverRevealTitle({ children, className, as: Tag = "h2" }: CoverRevealTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isInView) return;
    const timer = window.setTimeout(() => setDone(true), 2500);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <Tag className={cn(className)}>{children}</Tag>
      {!done ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 origin-left bg-primary"
          initial={{ scaleX: 1 }}
          animate={isInView ? { scaleX: 0 } : undefined}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => isInView && setDone(true)}
          aria-hidden
        />
      ) : null}
    </div>
  );
}
