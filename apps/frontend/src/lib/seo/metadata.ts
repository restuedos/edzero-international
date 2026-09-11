import type { Metadata } from "next";
import { getGlobalSettings } from "@/lib/api/settings";
import { BRAND } from "@/lib/brand";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function createPageMetadata({
  title,
  description,
  path = "",
  image = BRAND.logoFull,
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}): Promise<Metadata> {
  const settings = await getGlobalSettings();
  const fullTitle = title.includes(settings.companyName)
    ? title
    : `${title} | ${settings.companyName}`;
  const metaDescription =
    description || settings.companyDescription || "EDZero International - From Zero to Global Career";

  const imageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;

  return {
    title: fullTitle,
    description: metaDescription,
    metadataBase: new URL(siteUrl),
    manifest: "/site.webmanifest",
    alternates: {
      canonical: `${siteUrl}${path}`,
    },
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      url: `${siteUrl}${path}`,
      siteName: settings.companyName,
      locale: "id_ID",
      type: "website",
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [imageUrl],
    },
  };
}
