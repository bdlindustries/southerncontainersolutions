export type Review = {
  name: string;
  company?: string;
  location: string;
  /** Whole stars, 1–5. */
  rating: number;
  /** Copied verbatim from the Google review. */
  text: string;
  source: "Google";
  /** ISO date the review was posted, e.g. "2026-03-14". */
  date: string;
};

// TODO: Paste real Google reviews here, word for word, with the reviewer's permission.
// Testimonials stay hidden on the site while this array is empty.
export const REVIEWS: Review[] = [];

/** Newest first. */
export function getReviews(limit?: number): Review[] {
  const sorted = [...REVIEWS].sort((a, b) => b.date.localeCompare(a.date));
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}
