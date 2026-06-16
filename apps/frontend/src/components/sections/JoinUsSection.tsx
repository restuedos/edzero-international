"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { resolveMediaUrl } from "@/lib/api/client";
import { STOCK_IMAGES } from "@/lib/stock-images";
import type { BannerItem, GlobalSettings } from "@/types";

interface JoinUsSectionProps {
  banners: BannerItem[];
  settings: GlobalSettings;
}

export function JoinUsSection({ banners, settings }: JoinUsSectionProps) {
  const { t } = useI18n();
  const join = t.home.joinUs;
  const sectionTitle = settings.joinUsTitle?.trim() || join.title;
  const sectionSubtitle = settings.joinUsSubtitle?.trim() || join.subtitle;

  const slides = banners.length
    ? banners.map((banner, index) => ({
        title: banner.title,
        imageUrl:
          resolveMediaUrl(banner.image) ??
          STOCK_IMAGES.joinUs[index % STOCK_IMAGES.joinUs.length],
      }))
    : join.fallbackSlides.map((slide, index) => ({
        title: slide.title,
        imageUrl: STOCK_IMAGES.joinUs[index % STOCK_IMAGES.joinUs.length],
      }));

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="join-us" className="section-padding scroll-mt-24">
      <Container>
        <InViewSlideUp>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-secondary text-secondary-foreground shadow-2xl">
            <div className="absolute inset-0">
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={slides[activeIndex]?.imageUrl ?? STOCK_IMAGES.joinUs[0]}
                    alt={slides[activeIndex]?.title ?? join.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/92 via-secondary/75 to-secondary/40" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative grid gap-8 px-8 py-14 sm:grid-cols-2 sm:items-center sm:px-14 sm:py-20">
              <div>
                <p className="eyebrow-inverse">{join.eyebrow}</p>
                <CoverRevealTitle
                  as="h2"
                  className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl"
                >
                  {sectionTitle}
                </CoverRevealTitle>
                <p className="mt-4 text-lg leading-8 text-secondary-foreground/90">
                  {sectionSubtitle}
                </p>
                <motion.p
                  key={slides[activeIndex]?.title}
                  className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  {slides[activeIndex]?.title}
                </motion.p>

                {slides.length > 1 ? (
                  <div className="mt-6 flex gap-2">
                    {slides.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className={`h-1.5 rounded-full transition-all ${
                          index === activeIndex
                            ? "w-8 bg-primary"
                            : "w-4 bg-white/40 hover:bg-white/60"
                        }`}
                        aria-label={t.common.goToSlide.replace("{index}", String(index + 1))}
                      />
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 sm:items-end">
                {join.ctas.map((cta) => (
                  <Link
                    key={cta.href + cta.label}
                    href={cta.href}
                    className="group flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-white px-8 py-5 text-base font-semibold text-secondary transition-transform hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
                  >
                    {cta.label}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </InViewSlideUp>
      </Container>
    </section>
  );
}
