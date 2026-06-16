import { HeroContent } from "@/components/sections/HeroContent";
import { resolveMediaUrl } from "@/lib/api/client";
import type { BannerItem, ProgramItem } from "@/types";

interface HeroSectionProps {
  banner?: BannerItem;
  programs: ProgramItem[];
}

export function HeroSection({ banner, programs }: HeroSectionProps) {
  const backgroundUrl = banner?.image ? resolveMediaUrl(banner.image) : null;

  return <HeroContent banner={banner} backgroundUrl={backgroundUrl} programs={programs} />;
}
