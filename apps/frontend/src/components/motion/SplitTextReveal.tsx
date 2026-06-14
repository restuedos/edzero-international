"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function SplitTextReveal({ text, className, delay = 0 }: SplitTextRevealProps) {
  const chars = text.split("");

  return (
    <span className={cn("inline", className)}>
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.35,
            delay: delay + index * 0.028,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ whiteSpace: char === " " ? "pre" : undefined }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
