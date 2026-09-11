import { getHomeHighlights } from "@/lib/api/home-highlights";
import { WhyEdzeroContent } from "@/components/sections/WhyEdzeroContent";
import type { GlobalSettings } from "@/types";

interface WhyEdzeroSectionProps {
  settings: GlobalSettings;
}

export async function WhyEdzeroSection({ settings }: WhyEdzeroSectionProps) {
  const highlights = await getHomeHighlights("Why EDZero");

  return (
    <WhyEdzeroContent
      highlights={highlights}
      description={settings.whyEdzeroDescription}
    />
  );
}
