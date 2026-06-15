import { vercelStegaClean } from "@vercel/stega";

/** Remove Strapi Live Preview metadata embedded in string fields. */
export function cleanStegaString(value: string | null | undefined): string {
  if (!value) return "";
  return vercelStegaClean(value);
}
