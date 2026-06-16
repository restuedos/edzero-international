"use client";

import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { BalancedGrid } from "@/components/ui/BalancedGrid";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { getDefaultHighlightIcon, resolveLucideIcon } from "@/lib/lucide-icons";
import type { HomeHighlightItem } from "@/types";

interface WhyJapanContentProps {
  highlights: HomeHighlightItem[];
}

export function WhyJapanContent({ highlights }: WhyJapanContentProps) {
  const { t } = useI18n();
  const whyJapan = t.home.whyJapan;

  return (
    <section id="why-japan" className="border-t border-border bg-white py-16 sm:py-20 scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow={whyJapan.eyebrow}
          title={whyJapan.title}
          align="center"
        />

        <BalancedGrid
          variant="text"
          className="mt-10"
          items={highlights.map((item, index) => {
            const Icon = resolveLucideIcon(
              item.icon,
              resolveLucideIcon(getDefaultHighlightIcon("Why Japan", index)),
            );

            return (
              <InViewSlideUp key={item.documentId} delay={index * 0.08} className="h-full">
                <article className="flex h-full min-h-[180px] flex-col rounded-2xl border border-border bg-muted/30 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-md">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-bold text-muted-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 flex-1 text-base font-medium leading-7 text-foreground">
                    {item.content}
                  </p>
                </article>
              </InViewSlideUp>
            );
          })}
        />
      </Container>
    </section>
  );
}
