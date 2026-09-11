"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollIndicator } from "@/components/motion/ScrollIndicator";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { BannerItem, ProgramItem } from "@/types";

interface HeroContentProps {
  banner?: BannerItem;
  backgroundUrl?: string | null;
  programs: ProgramItem[];
}

export function HeroContent({ banner, backgroundUrl, programs }: HeroContentProps) {
  const { t } = useI18n();
  const hero = t.home.hero;
  const lineupPrograms = programs.slice(0, 5);
  const lineupCount = String(lineupPrograms.length).padStart(2, "0");

  const title = banner?.title || hero.defaultTitle;
  const titleParts = title.includes(" to ") ? title.split(" to ") : [title, null];

  return (
    <section id="hero" className="relative -mt-20 flex min-h-svh items-center overflow-hidden pt-20 pb-24 text-secondary-foreground sm:pb-28 scroll-mt-24">
      {backgroundUrl ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            style={{ backgroundImage: `url("${backgroundUrl}")` }}
            role="img"
            aria-label={banner?.image?.alternativeText || banner?.title || t.common.defaultBannerLabel}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/94 via-secondary/88 to-accent/75" />
        </>
      ) : (
        <div className="brand-gradient absolute inset-0" />
      )}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      <Container className="relative z-10 py-8 sm:py-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <motion.p
              className="eyebrow-inverse"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {hero.brand}
            </motion.p>

            <h1 className="mt-6 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.12] tracking-tight">
              {titleParts[1] ? (
                <>
                  <span className="block text-gradient-brand">
                    <SplitTextReveal text={titleParts[0] ?? title} delay={0.1} />
                  </span>
                  <span className="mt-1 block text-white/90">
                    <SplitTextReveal text={`to ${titleParts[1]}`} delay={0.45} />
                  </span>
                </>
              ) : (
                <span className="text-gradient-brand">
                  <SplitTextReveal text={title} delay={0.1} />
                </span>
              )}
            </h1>

            <motion.p
              className="mt-6 max-w-xl text-base leading-8 text-secondary-foreground/85 sm:text-lg"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {banner?.subtitle || hero.defaultSubtitle}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
            >
              <Button asChild size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25">
                <Link href={banner?.buttonLink || "/#program"}>
                  {banner?.buttonLabel || hero.defaultButton}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/25 bg-white/10 px-8 text-white hover:bg-white/20"
              >
                <Link href="/contact">{hero.contactButton}</Link>
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {hero.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-white/10" />
            <div className="rounded-[2rem] border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur-md sm:p-10">
              <div className="flex items-end justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-soft">
                  {hero.programLineup}
                </p>
                <span className="text-5xl font-bold text-white/10 font-display">{lineupCount}</span>
              </div>
              <ul className="mt-8 space-y-0 border-t border-white/10">
                {lineupPrograms.map((program, index) => (
                  <li
                    key={program.documentId}
                    className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors hover:bg-white/5"
                  >
                    <span className="text-xs font-bold text-primary-soft/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform group-hover:scale-125" />
                    <span className="text-sm font-medium text-white/90">{program.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#program"
                className="mt-6 inline-flex text-sm font-semibold text-primary-soft transition-colors hover:text-white"
              >
                {hero.viewAllPrograms}
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>

      {!backgroundUrl ? (
        <>
          <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
        </>
      ) : null}

      <ScrollIndicator href="#about-edzero" />
    </section>
  );
}
