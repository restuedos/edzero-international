import { BRAND } from "@/lib/brand";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function OrganizationJsonLd({
  description,
  email,
  telephone,
}: {
  description?: string | null;
  email?: string | null;
  telephone?: string | null;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    slogan: BRAND.tagline,
    url: siteUrl,
    logo: `${siteUrl}${BRAND.logoFull}`,
    description:
      description ||
      "Developing Indonesian Talent for Japan and Beyond.",
    ...(email ? { email } : {}),
    ...(telephone ? { telephone } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
