import React from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  showNumeric?: boolean;
}

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showNumeric = true,
}: StarRatingProps) {
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars${
        reviewCount !== undefined ? ` from ${reviewCount} reviews` : ""
      }`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const filled = rounded >= starIndex;
          const half = !filled && rounded >= starIndex - 0.5;
          return (
            <span key={starIndex} className="relative inline-flex">
              <Star className={`${iconClass} text-slate-300 fill-slate-200`} />
              {(filled || half) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? "100%" : "50%" }}
                >
                  <Star className={`${iconClass} text-[#0753A4] fill-[#0753A4]`} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-xs font-medium text-slate-600 tabular-nums">
          {rating.toFixed(1)}
          {reviewCount !== undefined && (
            <span className="text-slate-400"> ({reviewCount})</span>
          )}
        </span>
      )}
    </div>
  );
}
