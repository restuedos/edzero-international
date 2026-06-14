import "server-only";

import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, resolveLocale } from "./config";

export async function getRequestLocale() {
  const cookieStore = await cookies();
  return resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
}

export function getDefaultLocale() {
  const envLocale = process.env.STRAPI_DEFAULT_LOCALE;
  return resolveLocale(envLocale ?? DEFAULT_LOCALE);
}

export { getDateLocale } from "./config";
