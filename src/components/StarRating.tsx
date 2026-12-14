import React from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  showNumeric?: boolean;
  tone?: "light" | "dark";
}

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showNumeric = true,
  tone = "dark",
}: StarRatingProps) {
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const rounded = Math.round(rating * 2) / 2;

  const emptyClass =
    tone === "dark"
      ? "fill-[#27272A] text-[#27272A]"
      : "fill-[#E5E5E5] text-[#E5E5E5]";
  const fillClass =
    tone === "dark"
      ? "fill-[#FFFFFF] text-[#FFFFFF]"
      : "fill-[#0A0A0A] text-[#0A0A0A]";
  const textClass = tone === "dark" ? "text-white" : "text-[#0A0A0A]";
  const mutedClass = tone === "dark" ? "text-[#A1A1AA]" : "text-[#737373]";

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
              <Star className={`${iconClass} ${emptyClass}`} />
              {(filled || half) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? "100%" : "50%" }}
                >
                  <Star className={`${iconClass} ${fillClass}`} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className={`text-xs font-semibold tabular-nums ${textClass}`}>
          {rating.toFixed(1)}
          {reviewCount !== undefined && (
            <span className={`font-normal ${mutedClass}`}>
              {" "}
              ({reviewCount})
            </span>
          )}
        </span>
      )}
    </div>
  );
}
