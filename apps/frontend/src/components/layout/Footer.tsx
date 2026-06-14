"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/components/i18n/I18nProvider";
import { PreviewDisabledNavItem } from "@/components/preview/PreviewDisabledNavItem";
import { Container } from "@/components/ui/container";
import { BRAND } from "@/lib/brand";
import type { GlobalSettings } from "@/types";

interface FooterProps {
  settings: GlobalSettings;
  previewMode?: boolean;
}

const SOCIAL_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

export function Footer({ settings, previewMode = false }: FooterProps) {
  const { t } = useI18n();

  const socialLinks = [
    { key: "instagram", href: settings.instagram },
    { key: "facebook", href: settings.facebook },
    { key: "linkedin", href: settings.linkedin },
    { key: "youtube", href: settings.youtube },
  ].filter((item) => item.href?.trim());

  const footerLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/#program", label: t.nav.program },
    { href: "/services", label: t.nav.services },
    { href: "/partners", label: t.nav.partners },
    { href: "/news", label: t.nav.news },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer
      className={
        previewMode
          ? "pointer-events-none select-none border-t border-border bg-muted/30 opacity-60"
          : "border-t border-border bg-muted/30"
      }
    >
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Image
            src={BRAND.logoFull}
            alt={BRAND.name}
            width={240}
            height={80}
            className="h-20 w-auto object-contain"
          />
          <p className="text-sm leading-7 text-muted-foreground">{settings.companyDescription}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide">
            {t.footer.navigation}
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <li key={link.href}>
                {previewMode ? (
                  <PreviewDisabledNavItem label={link.label} />
                ) : (
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide">{t.footer.contact}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {settings.address ? <li>{settings.address}</li> : null}
            {settings.phone ? <li>{settings.phone}</li> : null}
            {settings.email ? <li>{settings.email}</li> : null}
            {settings.whatsapp ? (
              <li>{t.footer.whatsapp}: {settings.whatsapp}</li>
            ) : null}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide">{t.footer.tagline}</h4>
          <p className="text-sm leading-7 text-muted-foreground">{t.footer.taglineBody}</p>
          {socialLinks.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href!}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {SOCIAL_LABELS[social.key] ?? social.key}
                </a>
              ))}
            </div>
          ) : null}
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </Container>
    </footer>
  );
}
