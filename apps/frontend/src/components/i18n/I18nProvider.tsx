"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDateLocale } from "@/lib/i18n/config";
import { getMessages, type Messages } from "@/lib/i18n/messages";

interface I18nContextValue {
  locale: Locale;
  t: Messages;
  dateLocale: string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const value = useMemo(
    () => ({ locale, t: getMessages(locale), dateLocale: getDateLocale(locale) }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
