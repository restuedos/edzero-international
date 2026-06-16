import { getHomeHighlights } from "@/lib/api/home-highlights";
import { WhyJapanContent } from "@/components/sections/WhyJapanContent";

export async function WhyJapanSection() {
  const highlights = await getHomeHighlights("Why Japan");

  return <WhyJapanContent highlights={highlights} />;
}
