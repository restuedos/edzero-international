"use client";

import { SectionHeading } from "@/components/motion/SectionHeading";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { BalancedGrid } from "@/components/ui/BalancedGrid";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import type { StatItemRecord } from "@/types";

interface StatsContentProps {
  stats: StatItemRecord[];
}

export function StatsContent({ stats: statItems }: StatsContentProps) {
  const { t } = useI18n();
  const statsHeading = t.home.stats;

  return (
    <section id="achievement" className="section-dark py-20 sm:py-24 scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow={statsHeading.eyebrow}
          title={statsHeading.title}
          inverse
          align="center"
        />

        <BalancedGrid
          variant="stats"
          className="mt-14"
          items={statItems.map((item, index) => (
            <InViewSlideUp key={item.documentId} delay={index * 0.08}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
                <AnimatedCounter
                  value={item.value}
                  className="font-display text-5xl font-bold text-white sm:text-6xl"
                />
                <p className="mt-3 text-sm text-white/60">{item.label}</p>
                <div className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-primary/20 blur-2xl" />
              </div>
            </InViewSlideUp>
          ))}
        />
      </Container>
    </section>
  );
}
