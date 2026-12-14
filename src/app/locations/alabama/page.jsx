import StateHubLanding from "@/components/StateHubLanding";
import { getLiveInventory } from "@/lib/firebase";
import { resolveLocationOfficeSummary } from "@/lib/locationOfficeSummary";
import { buildStateHubMetadata } from "@/lib/stateHubMetadata";

export const metadata = buildStateHubMetadata("alabama");

export default async function AlabamaLocationsHubPage() {
  const inventory = await getLiveInventory();
  const officeSummary = resolveLocationOfficeSummary(inventory);

  return (
    <StateHubLanding
      hubSlug="alabama"
      stateName="Alabama"
      stateCode="AL"
      officeSummary={officeSummary}
    />
  );
}