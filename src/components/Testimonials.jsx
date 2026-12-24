import { ExternalLink, Star } from "lucide-react";
import { getReviews } from "@/lib/data/reviews";
import { GOOGLE_LISTING_URL } from "@/lib/googleListing";

function StarRating({ rating, size }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rounded} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`${size} ${i < rounded ? "fill-accent text-accent" : "fill-line text-subtle"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, compact }) {
  const byline = [review.name, review.company].filter(Boolean).join(", ");
  return (
    <figure
      className={`bg-white rounded border border-edge flex flex-col h-full ${compact ? "p-5" : "p-6 md:p-8"}`}
    >
      <StarRating rating={review.rating} size={compact ? "w-4 h-4" : "w-5 h-5"} />
      <blockquote
        className={`text-ink leading-relaxed font-medium mt-4 flex-1 ${compact ? "text-sm line-clamp-5" : "text-base"}`}
      >
        “{review.text}”
      </blockquote>
      <figcaption className="mt-5 pt-4 border-t border-edge flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-extrabold text-ink text-sm leading-snug">{byline}</p>
          {review.location ? (
            <p className="text-xs font-medium text-subtle mt-0.5">{review.location}</p>
          ) : null}
        </div>
        <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-widest text-subtle bg-concrete rounded px-2 py-1">
          {review.source} review
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Customer reviews from `src/lib/data/reviews.ts`. Renders nothing when there are no reviews.
 * `variant="compact"` is the short strip used on product pages.
 */
export default function Testimonials({ variant = "full", limit, className = "" }) {
  const compact = variant === "compact";
  const reviews = getReviews(limit ?? (compact ? 2 : 6));
  if (reviews.length === 0) return null;

  return (
    <section className={className} aria-labelledby="testimonials-heading">
      <h2
        id="testimonials-heading"
        className={`font-extrabold text-ink ${compact ? "text-2xl mb-6" : "text-3xl md:text-4xl mb-10"}`}
      >
        What Customers Say
      </h2>
      <div
        className={`grid grid-cols-1 gap-6 ${compact ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}
      >
        {reviews.map((review) => (
          <ReviewCard key={`${review.name}-${review.date}`} review={review} compact={compact} />
        ))}
      </div>
      <a
        href={GOOGLE_LISTING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 font-bold text-accent underline hover:text-accent ${compact ? "mt-5 text-sm" : "mt-8"}`}
      >
        See all reviews on Google
        <ExternalLink className="w-4 h-4" aria-hidden />
      </a>
    </section>
  );
}
