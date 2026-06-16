import { getHomeHighlights } from "@/lib/api/home-highlights";
import { WhyIjefContent } from "@/components/sections/WhyIjefContent";
import type { GlobalSettings } from "@/types";

interface WhyIjefSectionProps {
  settings: GlobalSettings;
}

export async function WhyIjefSection({ settings }: WhyIjefSectionProps) {
  const highlights = await getHomeHighlights("Why IJEF");

  return (
    <WhyIjefContent
      highlights={highlights}
      description={settings.whyIjefDescription}
    />
  );
}
