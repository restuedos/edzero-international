"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { setLocale } from "@/actions/locale";
import { useI18n } from "@/components/i18n/I18nProvider";
import { LOCALES, LOCALE_COOKIE, type Locale, resolveLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils/cn";

function readLocaleCookie(): Locale {
  if (typeof document === "undefined") return "id";
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
  return resolveLocale(match?.[1]);
}

interface LanguageSwitcherProps {
  className?: string;
  disabled?: boolean;
  variant?: "default" | "inverse";
}

export function LanguageSwitcher({
  className,
  disabled = false,
  variant = "default",
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();
  const [currentLocale, setCurrentLocale] = useState<Locale>("id");

  useEffect(() => {
    setCurrentLocale(readLocaleCookie());
  }, []);

  const handleSelect = (locale: Locale) => {
    if (disabled || pending || locale === currentLocale) return;

    setCurrentLocale(locale);

    startTransition(async () => {
      await setLocale(locale, pathname);
      router.refresh();
    });
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1 py-1 text-xs font-semibold tracking-wide",
        variant === "inverse"
          ? "border border-white/20 bg-white/10"
          : "border border-border bg-background/80",
        disabled && "pointer-events-none opacity-50",
        pending && "opacity-70",
        className,
      )}
      aria-label={t.common.selectLanguage}
    >
      {LOCALES.map((locale, index) => (
        <span key={locale.code} className="inline-flex items-center">
          <button
            type="button"
            onClick={() => handleSelect(locale.code)}
            disabled={disabled || pending}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              currentLocale === locale.code
                ? variant === "inverse"
                  ? "bg-white text-secondary"
                  : "bg-primary text-primary-foreground"
                : variant === "inverse"
                  ? "text-white/70 hover:text-white"
                  : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={currentLocale === locale.code ? "true" : undefined}
          >
            {locale.label}
          </button>
          {index < LOCALES.length - 1 ? (
            <span className="mx-0.5 text-border select-none" aria-hidden>|</span>
          ) : null}
        </span>
      ))}
    </div>
  );
}
