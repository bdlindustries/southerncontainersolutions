import StateHubLanding from "@/components/StateHubLanding";
import { getLiveInventory } from "@/lib/firebase";
import { resolveLocationOfficeSummary } from "@/lib/locationOfficeSummary";
import { buildStateHubMetadata } from "@/lib/stateHubMetadata";

export const metadata = buildStateHubMetadata("texas");

export default async function TexasLocationsHubPage() {
  const inventory = await getLiveInventory();
  const officeSummary = resolveLocationOfficeSummary(inventory);

  return (
    <StateHubLanding
      hubSlug="texas"
      stateName="Texas"
      stateCode="TX"
      officeSummary={officeSummary}
    />
  );
}