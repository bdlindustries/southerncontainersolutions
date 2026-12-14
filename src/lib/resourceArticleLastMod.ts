/** ISO timestamps aligned with git when each resource article shipped. */
export const RESOURCE_ARTICLE_GIT_ISO: Record<string, string> = {
  "container-office-cost": "2026-12-14T12:00:00.000Z",
  "container-office-vs-office-trailer": "2026-12-14T12:00:00.000Z",
  "20ft-vs-40ft-container-office": "2026-12-14T12:00:00.000Z",
};

export function resourceArticleDateModified(slug: string): string {
  return RESOURCE_ARTICLE_GIT_ISO[slug] ?? RESOURCE_ARTICLE_GIT_ISO["container-office-cost"];
}

export function formatResourceLastUpdated(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}