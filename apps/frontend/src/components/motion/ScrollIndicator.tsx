"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/components/i18n/I18nProvider";

interface ScrollIndicatorProps {
  href: string;
}

export function ScrollIndicator({ href }: ScrollIndicatorProps) {
  const { t } = useI18n();
  const label = t.common.scroll.toUpperCase();

  return (
    <a
      href={href}
      className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-white/60 transition-colors hover:text-white/90"
      aria-label={t.common.scroll}
    >
      <motion.div
        className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-white/45 pt-2.5 shadow-lg backdrop-blur-sm"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.span
          className="block h-2 w-1 rounded-full bg-white"
          animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <span className="text-[10px] font-semibold uppercase tracking-[0.35em]">{label}</span>
    </a>
  );
}
