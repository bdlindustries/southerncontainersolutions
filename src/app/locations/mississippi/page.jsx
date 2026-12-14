import StateHubLanding from "@/components/StateHubLanding";
import { getLiveInventory } from "@/lib/firebase";
import { resolveLocationOfficeSummary } from "@/lib/locationOfficeSummary";
import { buildStateHubMetadata } from "@/lib/stateHubMetadata";

export const metadata = buildStateHubMetadata("mississippi");

export default async function MississippiLocationsHubPage() {
  const inventory = await getLiveInventory();
  const officeSummary = resolveLocationOfficeSummary(inventory);

  return (
    <StateHubLanding
      hubSlug="mississippi"
      stateName="Mississippi"
      stateCode="MS"
      officeSummary={officeSummary}
    />
  );
}