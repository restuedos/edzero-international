"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoverReveal } from "@/components/motion/CoverReveal";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { Marquee } from "@/components/motion/Marquee";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import { BRAND } from "@/lib/brand";
import { resolveMediaUrl } from "@/lib/api/client";
import { STOCK_IMAGES } from "@/lib/stock-images";
import type { GalleryImageItem, GlobalSettings } from "@/types";

interface AboutIntroContentProps {
  settings: GlobalSettings;
  galleries?: GalleryImageItem[];
}

const FALLBACK_GALLERY = [
  { src: STOCK_IMAGES.about.main, alt: "Pelatihan bahasa Jepang" },
  { src: STOCK_IMAGES.about.team, alt: "Tim IJEF" },
  { src: STOCK_IMAGES.about.japan, alt: "Kehidupan di Jepang" },
  { src: STOCK_IMAGES.about.training, alt: "Persiapan karier" },
];

export function AboutIntroContent({ settings, galleries = [] }: AboutIntroContentProps) {
  const { t } = useI18n();
  const about = t.home.about;
  const visionText = settings.visionText?.trim() || about.visionText;
  const missionItems =
    settings.missionItems?.map((item) => item.text).filter(Boolean) ?? about.missionItems;

  const galleryItems =
    galleries.length > 0
      ? galleries.map((item, index) => ({
          src:
            resolveMediaUrl(item.image) ??
            FALLBACK_GALLERY[index % FALLBACK_GALLERY.length].src,
          alt: item.image?.alternativeText || item.title,
        }))
      : FALLBACK_GALLERY;

  return (
    <>
      <section id="about-ijef" className="section-padding scroll-mt-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <InViewSlideUp className="lg:col-span-5">
              <p className="eyebrow">{about.eyebrow}</p>
              <CoverRevealTitle
                as="h2"
                className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl"
              >
                {about.title}
                <span className="block text-primary">{about.titleAccent}</span>
              </CoverRevealTitle>
              <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
                {settings.companyDescription?.trim() || t.fallback.companyDescription}
              </p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                {t.common.learnMore}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </InViewSlideUp>

            <InViewSlideUp className="lg:col-span-7" delay={0.1}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-secondary p-8 text-secondary-foreground sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">
                    {about.vision}
                  </p>
                  <p className="mt-4 text-lg font-medium leading-8">{visionText}</p>
                  <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-primary/20 blur-2xl" />
                </div>

                <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {about.mission}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                    {missionItems.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </InViewSlideUp>
          </div>
        </Container>

        <InViewSlideUp className="mt-14" delay={0.15}>
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {galleryItems.map((item, index) => (
              <CoverReveal
                key={`${item.src}-${index}`}
                className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent" />
              </CoverReveal>
            ))}
          </div>
        </InViewSlideUp>
      </section>

      <div className="border-y border-border/60 bg-muted/30 py-6">
        <Marquee duration={50} className="opacity-30">
          {Array.from({ length: 6 }).map((_, index) => (
            <span
              key={index}
              className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl"
            >
              {BRAND.name}
            </span>
          ))}
        </Marquee>
      </div>
    </>
  );
}
