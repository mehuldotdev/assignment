"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Eye, ShoppingBag } from "lucide-react";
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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A]">
      {/* Studio Backdrop Image + Quick View */}
      <div className="relative mb-4 aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#F4F4F4]">
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-white uppercase">
            {product.badge}
          </span>
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-semibold text-[#0A0A0A] opacity-0 backdrop-blur-xs transition-all duration-150 hover:border-[#0A0A0A] focus:opacity-100 group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold tracking-[0.14em] text-[#737373] uppercase">
            {product.brand}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.1em] text-[#525252] uppercase">
            {product.category}
          </span>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mb-1.5 flex items-center justify-between gap-1 text-base font-bold tracking-tight text-[#0A0A0A] transition-colors hover:underline focus:outline-none focus-visible:underline"
        >
          <span className="truncate">{product.title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#737373] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]" />
        </Link>

        <div className="mb-3">
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="sm"
          />
        </div>

        <div className="mb-4 mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#0A0A0A] tabular-nums">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs font-medium text-[#737373] line-through tabular-nums">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-xs font-bold tracking-[0.14em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${
            justAdded
              ? "border border-[#0A0A0A] bg-[#F5F5F7] text-[#0A0A0A]"
              : "bg-[#0A0A0A] text-white hover:bg-[#262626] active:scale-[0.99]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
