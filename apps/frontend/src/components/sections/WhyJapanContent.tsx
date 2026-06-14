"use client";

import { Globe, Sparkles, TrendingUp } from "lucide-react";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";

const icons = [TrendingUp, Sparkles, Globe];

interface WhyJapanContentProps {
  points: string[];
}

export function WhyJapanContent({ points }: WhyJapanContentProps) {
  const { t } = useI18n();
  const whyJapan = t.home.whyJapan;

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={whyJapan.eyebrow}
          title={whyJapan.title}
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {points.map((point, index) => {
            const Icon = icons[index] ?? Globe;

            return (
              <InViewSlideUp key={point} delay={index * 0.08} className="h-full">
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
                    {point}
                  </p>
                </article>
              </InViewSlideUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
