import { getActiveGalleries } from "@/lib/api/galleries";
import { AboutIntroContent } from "@/components/sections/AboutIntroContent";
import type { GlobalSettings } from "@/types";

interface AboutIntroSectionProps {
  settings: GlobalSettings;
}

export async function AboutIntroSection({ settings }: AboutIntroSectionProps) {
  const galleries = await getActiveGalleries();

  return <AboutIntroContent settings={settings} galleries={galleries} />;
}
