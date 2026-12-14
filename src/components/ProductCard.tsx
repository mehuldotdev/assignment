"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Eye, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { StarRating } from "./StarRating";
import { MagneticButton } from "./ui/MotionPrimitives";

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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40">
      {/* Studio Product Image + Quick View */}
      <div className="relative mb-3.5 aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#F4F4F4]">
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#09090B] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-white uppercase">
            {product.badge}
          </span>
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-semibold text-[#09090B] opacity-0 backdrop-blur-xs transition-all duration-150 hover:border-[#09090B] focus:opacity-100 group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* LUXORA-style Card Body */}
      <div className="flex flex-1 flex-col px-0.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#27272A] px-2.5 py-0.5 text-[11px] font-medium text-white/85">
            {product.brand}
          </span>
          <StarRating
            rating={product.rating}
            size="sm"
            showNumeric
            tone="dark"
          />
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mb-1 line-clamp-1 text-base font-bold tracking-tight text-white transition-colors hover:underline focus:outline-none focus-visible:underline"
        >
          {product.title}
        </Link>

        <p className="mb-3 line-clamp-1 text-xs text-[#A1A1AA]">
          {product.description}
        </p>

        <div className="mb-3.5 mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold text-white tabular-nums">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs font-medium text-[#71717A] line-through tabular-nums">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <MagneticButton
          type="button"
          onClick={handleQuickAdd}
          className={`inline-flex h-10 w-full items-center justify-center rounded-xl text-xs font-bold tracking-[0.12em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            justAdded
              ? "border border-white/40 bg-[#27272A] text-white"
              : "bg-[#FFFFFF] text-[#09090B] hover:bg-[#E4E4E7]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </MagneticButton>
      </div>
    </article>
  );
}
