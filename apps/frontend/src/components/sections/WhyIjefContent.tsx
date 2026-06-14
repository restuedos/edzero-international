"use client";

import { Award, CheckCircle2, Shield, Users, type LucideIcon } from "lucide-react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const BADGE_ICONS: LucideIcon[] = [Shield, Award, Users, CheckCircle2];

/** Satu kolom dalam grid 4-kolom dengan gap-3 */
const SECOND_ROW_CARD_WIDTH =
  "w-full sm:w-[calc((100%-0.75rem*3)/4)] sm:max-w-[calc((100%-0.75rem*3)/4)] sm:shrink-0";

interface WhyIjefContentProps {
  points: string[];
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
    <div
      className="flex h-full min-h-[7.5rem] w-full items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md"
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <p className="text-sm leading-7 text-muted-foreground">{point}</p>
    </div>
  );
}

export function WhyIjefContent({ points, description }: WhyIjefContentProps) {
  const { t } = useI18n();
  const whyIjef = t.home.whyIjef;
  const sectionDescription = description?.trim() || whyIjef.description;
  const firstRow = points.slice(0, 4);
  const secondRow = points.slice(4);

  return (
    <section className="relative overflow-hidden bg-muted/50 py-16 sm:py-20">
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

        <div className="mt-12 space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:items-stretch">
            {firstRow.map((point, index) => {
              const Icon = BADGE_ICONS[index] ?? CheckCircle2;
              return (
                <InViewSlideUp
                  key={point}
                  delay={0.08 + index * 0.04}
                  className="h-full w-full min-h-0"
                >
                  <WhyIjefCard point={point} icon={Icon} />
                </InViewSlideUp>
              );
            })}
          </div>

          {secondRow.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-3">
              {secondRow.map((point, index) => (
                <InViewSlideUp
                  key={point}
                  delay={0.2 + index * 0.05}
                  className={cn("h-full min-h-0", SECOND_ROW_CARD_WIDTH)}
                >
                  <WhyIjefCard point={point} icon={CheckCircle2} />
                </InViewSlideUp>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
