"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { CoverRevealTitle } from "@/components/motion/CoverReveal";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import type { GlobalSettings } from "@/types";

interface CTASectionProps {
  settings?: GlobalSettings | null;
}

export function CTASection({ settings }: CTASectionProps) {
  const { t } = useI18n();
  const cta = t.home.cta;

  const contactItems = [
    settings?.phone
      ? { icon: Phone, label: t.common.phone, value: settings.phone, href: `tel:${settings.phone}` }
      : null,
    settings?.email
      ? { icon: Mail, label: t.common.email, value: settings.email, href: `mailto:${settings.email}` }
      : null,
    settings?.whatsapp
      ? {
          icon: MessageCircle,
          label: t.footer.whatsapp,
          value: settings.whatsapp,
          href: `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`,
        }
      : null,
  ].filter(Boolean) as Array<{
    icon: typeof Phone;
    label: string;
    value: string;
    href: string;
  }>;

  return (
    <section className="section-dark relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(224,0,0,0.28),transparent_50%)]" />
      <Container className="relative">
        <InViewSlideUp>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow-inverse">{cta.eyebrow}</p>
              <CoverRevealTitle
                as="h2"
                className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
              >
                {cta.title}
              </CoverRevealTitle>
              <p className="mt-5 max-w-xl text-lg leading-8 text-secondary-foreground/85">
                {cta.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {cta.consult}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#program"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {cta.explore}
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <Link
                href="/contact"
                className="group flex items-center justify-between border-b border-white/15 pb-6 transition-colors hover:border-primary/50"
              >
                <div>
                  <p className="font-display text-3xl font-bold text-white sm:text-4xl">Contact</p>
                  <p className="mt-2 text-sm text-white/60">{cta.description}</p>
                </div>
                <ArrowUpRight className="h-8 w-8 text-white/70 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
              </Link>

              {contactItems.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                        className="border-l-2 border-primary/60 pl-4 transition-colors hover:border-primary"
                      >
                        <Icon className="h-5 w-5 text-primary-soft" />
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/45">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
                      </a>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </InViewSlideUp>
      </Container>
    </section>
  );
}
