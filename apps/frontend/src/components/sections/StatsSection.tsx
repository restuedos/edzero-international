import { getStats } from "@/lib/api/stats";
import { StatsContent } from "@/components/sections/StatsContent";

export async function StatsSection() {
  const stats = await getStats();

  return <StatsContent stats={stats} />;
}
