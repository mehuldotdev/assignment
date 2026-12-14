"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Eye, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0753A4]/30 hover:shadow-md">
      {/* Product Cover Image + Quick View trigger */}
      <div className="relative mb-4 aspect-[5/4] w-full overflow-hidden rounded-xl bg-slate-50">
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0753A4]"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#0753A4] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white shadow-xs">
            {product.badge}
          </span>
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-700 opacity-0 shadow-sm backdrop-blur-xs transition-all duration-150 hover:border-[#0753A4] hover:text-[#0753A4] focus:opacity-100 group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {product.brand}
          </span>
          <span className="text-[11px] font-medium text-slate-500">
            {product.category}
          </span>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mb-1.5 line-clamp-1 text-base font-bold text-slate-900 transition-colors hover:text-[#0753A4] focus:outline-none focus-visible:underline"
        >
          {product.title}
        </Link>

        <div className="mb-2.5">
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="sm"
          />
        </div>

        <div className="mb-4 mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold text-slate-900 tabular-nums">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs font-medium text-slate-400 line-through tabular-nums">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0753A4] focus-visible:ring-offset-2 ${
            justAdded
              ? "bg-emerald-600 text-white"
              : "bg-[#0753A4] text-white hover:bg-[#064487] active:scale-[0.99]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
