"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { Marquee } from "@/components/motion/Marquee";
import { useI18n } from "@/components/i18n/I18nProvider";
import { resolveMediaUrl } from "@/lib/api/client";
import { Container } from "@/components/ui/container";
import type { PartnerItem } from "@/types";

interface PartnersMarqueeProps {
  partners: PartnerItem[];
}

export function PartnersMarquee({ partners }: PartnersMarqueeProps) {
  const { t } = useI18n();
  const displayPartners = partners.length ? partners : [];

  const midpoint = Math.ceil(displayPartners.length / 2);
  const rowOne = displayPartners.slice(0, midpoint);
  const rowTwo = displayPartners.slice(midpoint);

  const PartnerPill = ({ partner }: { partner: PartnerItem }) => {
    const logoUrl = resolveMediaUrl(partner.logo);

    return (
      <span
        className="flex h-20 w-[200px] shrink-0 items-center justify-center rounded-2xl border border-border bg-card px-6 font-display text-base font-bold text-foreground shadow-sm sm:w-[220px]"
      >
        {logoUrl ? (
          <span className="relative block h-12 w-full max-w-[160px]">
            <Image
              src={logoUrl}
              alt={partner.logo?.alternativeText || partner.name}
              fill
              className="object-contain"
              sizes="160px"
            />
          </span>
        ) : (
          <span className="line-clamp-2 text-center leading-snug">{partner.name}</span>
        )}
      </span>
    );
  };

  const renderRow = (items: PartnerItem[]) =>
    items.map((partner) => <PartnerPill key={partner.documentId} partner={partner} />);

  return (
    <section id="partners" className="section-padding scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow={t.home.partners.eyebrow}
          title={t.home.partners.title}
          align="center"
        />
      </Container>

      {displayPartners.length > 0 ? (
        <div className="mt-14 space-y-6">
          <Marquee duration={80} repeat={6}>
            {renderRow(rowOne.length ? rowOne : displayPartners)}
          </Marquee>
          <Marquee reverse duration={90} repeat={6}>
            {renderRow(rowTwo.length ? rowTwo : displayPartners)}
          </Marquee>
        </div>
      ) : null}

      <Container>
        <InViewSlideUp className="mt-10 text-center" delay={0.1}>
          <Link
            href="/partners"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            {t.home.partners.viewAll}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </InViewSlideUp>
      </Container>
    </section>
  );
}
