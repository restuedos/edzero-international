import { getGlobalSettings } from "@/lib/api/settings";
import { getServiceSteps } from "@/lib/api/service-steps";
import { JourneyLineup } from "@/components/sections/JourneyLineup";

export async function JourneySection() {
  const [steps, settings] = await Promise.all([getServiceSteps(), getGlobalSettings()]);

  return (
    <JourneyLineup
      steps={steps}
      description={settings.serviceLineupDescription}
    />
  );
}
