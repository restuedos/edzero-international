import { HeroContent } from "@/components/sections/HeroContent";
import { resolveMediaUrl } from "@/lib/api/client";
import type { BannerItem, ProgramItem } from "@/types";

interface HeroSectionProps {
  banners: BannerItem[];
  programs: ProgramItem[];
}

export function HeroSection({ banners, programs }: HeroSectionProps) {
  const banner = banners[0];
  const backgroundUrl = resolveMediaUrl(banner?.image);

  return <HeroContent banner={banner} backgroundUrl={backgroundUrl} programs={programs} />;
}
