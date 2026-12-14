import { pageOpenGraph } from "@/lib/pageOpenGraph";
import type { StateHubSlug } from "@/lib/tier3LocationConsolidation";
import { getStateHubMeta } from "@/lib/stateHubConfig";

const PHONE = "(985) 251-2316";

export function buildStateHubMetadata(hub: StateHubSlug) {
  const { stateName } = getStateHubMeta(hub);
  const path = `/locations/${hub}`;
  const title = `Container Offices in ${stateName} | Built in Louisiana, Delivered to You`;
  const description = `Finished container offices built in Covington, LA and delivered across ${stateName}. Published prices, tilt-bed freight quoted by distance. ${PHONE}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, { title, description }),
    twitter: { card: "summary", title, description },
  };
}