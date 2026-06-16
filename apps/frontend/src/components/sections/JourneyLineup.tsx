"use client";

import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  Building2,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { ServiceStepModal, type ServiceStep } from "@/components/sections/ServiceStepModal";
import { useI18n } from "@/components/i18n/I18nProvider";
import { resolveMediaUrl } from "@/lib/api/client";
import { Container } from "@/components/ui/container";
import { STOCK_IMAGES } from "@/lib/stock-images";
import type { ServiceStepItem } from "@/types";

const STEP_ICONS: LucideIcon[] = [BookOpen, Lightbulb, Briefcase, Building2, GraduationCap];

const STEP_IMAGES = [
  STOCK_IMAGES.about.main,
  STOCK_IMAGES.about.training,
  STOCK_IMAGES.serviceHub,
  STOCK_IMAGES.about.japan,
  STOCK_IMAGES.about.team,
];

interface JourneyLineupProps {
  steps: ServiceStepItem[];
  description?: string | null;
}

export function JourneyLineup({ steps, description }: JourneyLineupProps) {
  const { t } = useI18n();
  const journey = t.home.journey;
  const [selected, setSelected] = useState<ServiceStep | null>(null);

  const serviceSteps: ServiceStep[] = steps.map((item, index) => ({
    step: item.stepNumber,
    label: item.label,
    title: item.title,
    description: item.description,
    detailTitle: item.detailTitle ?? undefined,
    detailBody: item.detailBody ?? undefined,
    icon: STEP_ICONS[index] ?? BookOpen,
    imageUrl:
      resolveMediaUrl(item.image) ?? STEP_IMAGES[index] ?? STOCK_IMAGES.serviceHub,
  }));

  return (
    <section id="services" className="section-dark scroll-mt-24 py-20 sm:py-24">
      <Container>
        <InViewSlideUp className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-inverse">{journey.eyebrow}</p>
          <CoverRevealTitle
            as="h2"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {journey.title}
            <span className="block text-red-200">{journey.titleAccent}</span>
          </CoverRevealTitle>
          <p className="mt-6 text-lg leading-8 text-white/75">
            {description?.trim() || t.services.description}
          </p>
        </InViewSlideUp>

        <InViewSlideUp delay={0.1} className="mt-12">
          <div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="mx-auto grid w-full min-w-[42rem] grid-cols-[repeat(5,minmax(0,1fr))] items-stretch gap-x-2 gap-y-4 sm:min-w-0 sm:gap-x-3 md:gap-x-4">
              {serviceSteps.map((item, index) => {
                const Icon = item.icon;
                const isLast = index === serviceSteps.length - 1;

                return (
                  <div
                    key={item.step}
                    className="relative flex min-w-0 items-stretch pr-2 sm:pr-3 md:pr-4"
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="group flex w-full min-h-[10.5rem] flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-3 py-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-white/10 hover:shadow-lg hover:shadow-primary/10 sm:min-h-[11rem] sm:px-4 sm:py-6"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-red-200 transition-colors group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/45">
                        {item.step}
                      </span>
                      <span className="mt-1 text-center font-display text-base font-bold leading-snug text-white sm:text-lg">
                        {item.title}
                      </span>
                      <span className="mt-1 text-center text-[11px] leading-5 text-white/55 sm:text-xs">
                        {item.label}
                      </span>
                    </button>

                    {!isLast ? (
                      <ChevronRight
                        className="pointer-events-none absolute -right-0.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/80 sm:h-5 sm:w-5"
                        aria-hidden
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">
              {journey.eyebrow}
            </p>
            <p className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              {t.home.hero.programLineup}
            </p>
            <p className="mt-2 text-sm text-white/60">{journey.clickHint}</p>
          </div>
        </InViewSlideUp>
      </Container>

      <ServiceStepModal step={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
