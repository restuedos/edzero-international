/** Returns a same-site path, or "/" for anything that could leave the site (//host, /\\host, https://...). */
export function safeRedirectPath(value: string | null | undefined): string {
  if (!value?.startsWith("/")) return "/";
  const base = "http://internal.invalid";
  const url = new URL(value, base);
  return url.origin === base ? `${url.pathname}${url.search}${url.hash}` : "/";
}
