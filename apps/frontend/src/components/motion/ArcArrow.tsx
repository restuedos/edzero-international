"use client";

import { motion } from "framer-motion";

interface ArcArrowProps {
  className?: string;
}

/** Decorative arrow that animates along a half-circle path (top → bottom). */
export function ArcArrow({ className }: ArcArrowProps) {
  return (
    <svg viewBox="0 0 120 200" className={className} fill="none" aria-hidden>
      <path
        d="M 20 20 Q 100 60 20 180"
        className="stroke-white/15"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      <motion.path
        d="M 20 20 Q 100 60 20 180"
        className="stroke-primary"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0, 1, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.polygon
        points="16,28 24,20 16,12"
        className="fill-primary"
        animate={{ offsetDistance: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ offsetPath: "path('M 20 20 Q 100 60 20 180')" }}
      />
    </svg>
  );
}
