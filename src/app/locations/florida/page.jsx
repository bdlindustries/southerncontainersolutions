import StateHubLanding from "@/components/StateHubLanding";
import { getLiveInventory } from "@/lib/firebase";
import { resolveLocationOfficeSummary } from "@/lib/locationOfficeSummary";
import { buildStateHubMetadata } from "@/lib/stateHubMetadata";

export const metadata = buildStateHubMetadata("florida");

export default async function FloridaLocationsHubPage() {
  const inventory = await getLiveInventory();
  const officeSummary = resolveLocationOfficeSummary(inventory);

  return (
    <StateHubLanding
      hubSlug="florida"
      stateName="Florida"
      stateCode="FL"
      officeSummary={officeSummary}
    />
  );
}