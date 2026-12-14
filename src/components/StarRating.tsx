import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
}: StarRatingProps) {
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const rounded = Math.round(rating);

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSize} ${
              star <= rounded
                ? "fill-[#1E40AF] text-[#1E40AF]"
                : "fill-slate-200 text-slate-200"
            }`}
          />
        ))}
      </div>
      {typeof reviewCount === "number" && (
        <span className="text-xs text-slate-500 ml-1">({reviewCount})</span>
      )}
    </div>
  );
}
