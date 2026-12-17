/**
 * Renders: 5-star rating display with numeric rating and review count.
 * Receives: `rating` (number) and `reviewCount` (number).
 * Calls: Nothing.
 * State: Stateless.
 */

interface StarRatingProps {
  rating: number;
  reviewCount: number;
}

export function StarRating({ rating, reviewCount }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`h-3.5 w-3.5 ${
              star <= filledStars
                ? "fill-[#d97706] text-[#d97706]"
                : "fill-none text-[#c8c6be]"
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <span className="text-xs font-medium text-[#1e3320]">{rating.toFixed(1)}</span>
      <span className="text-xs text-[#4a4a44]">({reviewCount})</span>
    </div>
  );
}
