"use client";

import { CheckCircle2, type LucideIcon } from "lucide-react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { BalancedGrid } from "@/components/ui/BalancedGrid";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { getDefaultHighlightIcon, resolveLucideIcon } from "@/lib/lucide-icons";
import type { HomeHighlightItem } from "@/types";

interface WhyIjefContentProps {
  highlights: HomeHighlightItem[];
  description?: string | null;
}

function WhyIjefCard({
  point,
  icon: Icon,
}: {
  point: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex h-full min-h-[7.5rem] w-full items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <p className="text-sm leading-7 text-muted-foreground">{point}</p>
    </div>
  );
}

export function WhyIjefContent({ highlights, description }: WhyIjefContentProps) {
  const { t } = useI18n();
  const whyIjef = t.home.whyIjef;
  const sectionDescription = description?.trim() || whyIjef.description;

  return (
    <section id="why-ijef" className="relative overflow-hidden bg-muted/50 py-16 sm:py-20 scroll-mt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.08),transparent_45%)]" />

      <Container className="relative">
        <InViewSlideUp className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{whyIjef.eyebrow}</p>
          <CoverRevealTitle
            as="h2"
            className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {whyIjef.title}
          </CoverRevealTitle>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">{sectionDescription}</p>
        </InViewSlideUp>

        <BalancedGrid
          variant="compact"
          className="mt-12"
          items={highlights.map((item, index) => {
            const Icon = resolveLucideIcon(
              item.icon,
              resolveLucideIcon(getDefaultHighlightIcon("Why IJEF", index), CheckCircle2),
            );

            return (
              <InViewSlideUp
                key={item.documentId}
                delay={0.08 + index * 0.04}
                className="h-full min-h-0"
              >
                <WhyIjefCard point={item.content} icon={Icon} />
              </InViewSlideUp>
            );
          })}
        />
      </Container>
    </section>
  );
}
