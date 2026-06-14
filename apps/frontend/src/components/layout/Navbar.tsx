"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { PreviewDisabledNavItem } from "@/components/preview/PreviewDisabledNavItem";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils/cn";

interface NavbarProps {
  previewMode?: boolean;
}

export function Navbar({ previewMode = false }: NavbarProps) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const [heroMode, setHeroMode] = useState(pathname === "/");

  const isHome = pathname === "/";

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setHeroMode(false);
      return;
    }

    const onScroll = () => {
      setHeroMode(window.scrollY < window.innerHeight * 0.85);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const navItems = useMemo(
    () => [
      { href: "/", label: t.nav.home },
      { href: "/about", label: t.nav.about },
      { href: "/#program", label: t.nav.program },
      { href: "/services", label: t.nav.services },
      { href: "/partners", label: t.nav.partners },
      { href: "/news", label: t.nav.news },
      { href: "/blog", label: t.nav.blog },
      { href: "/contact", label: t.nav.contact },
    ],
    [t.nav],
  );

  const transparent = isHome && heroMode;

  const isNavActive = (href: string) =>
    href === "/#program" ? pathname === "/" && hash === "#program" : pathname === href;

  const navLinkClass = (href: string) =>
    cn(
      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
      previewMode
        ? "cursor-not-allowed opacity-50"
        : transparent
          ? "hover:bg-white/10"
          : "hover:bg-muted",
      isNavActive(href)
        ? transparent
          ? "bg-white/15 text-white"
          : "bg-muted text-primary"
        : transparent
          ? "text-white/90"
          : "text-foreground",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        transparent
          ? "border-b border-white/10 bg-secondary/20 shadow-none backdrop-blur-sm"
          : "border-b border-border/60 bg-background/95 shadow-sm backdrop-blur-md",
        previewMode && "pointer-events-none select-none",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        {previewMode ? (
          <div className="flex shrink-0 items-center opacity-50">
            <Image
              src={BRAND.logoOnly}
              alt={BRAND.name}
              width={48}
              height={48}
              className="h-10 w-10 object-contain sm:hidden"
              priority
            />
            <Image
              src={BRAND.logoFull}
              alt={BRAND.name}
              width={220}
              height={72}
              className="hidden h-14 w-auto object-contain sm:block"
              priority
            />
          </div>
        ) : (
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={BRAND.logoOnly}
              alt={BRAND.name}
              width={48}
              height={48}
              className={cn(
                "h-10 w-10 object-contain sm:hidden",
                transparent && "brightness-0 invert",
              )}
              priority
            />
            <Image
              src={BRAND.logoFull}
              alt={BRAND.name}
              width={220}
              height={72}
              className={cn(
                "hidden h-14 w-auto object-contain sm:block",
                transparent && "brightness-0 invert",
              )}
              priority
            />
          </Link>
        )}

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            previewMode ? (
              <PreviewDisabledNavItem
                key={item.href}
                label={item.label}
                className={navLinkClass(item.href)}
              />
            ) : (
              <Link key={item.href} href={item.href} className={navLinkClass(item.href)}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher disabled={previewMode} variant={transparent ? "inverse" : "default"} />
          {previewMode ? (
            <PreviewDisabledNavItem
              label={t.nav.cta}
              className="inline-flex rounded-full bg-primary/40 px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            />
          ) : (
            <Button asChild className={transparent ? "bg-white text-secondary hover:bg-white/90" : ""}>
              <Link href="/contact">{t.nav.cta}</Link>
            </Button>
          )}
        </div>

        {!previewMode ? (
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher variant={transparent ? "inverse" : "default"} />
            <button
              type="button"
              className={cn(
                "inline-flex rounded-full border p-2",
                transparent ? "border-white/25 text-white" : "border-border",
              )}
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        ) : null}
      </Container>

      {open && !previewMode ? (
        <div className="border-t border-border bg-background lg:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium",
                  isNavActive(item.href) ? "bg-muted text-primary" : "text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2">
              <Link href="/contact">{t.nav.cta}</Link>
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
