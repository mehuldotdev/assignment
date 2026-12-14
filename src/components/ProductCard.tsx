"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCart();

  const cartItem = items.find((item) => item.product.id === product.id);
  const cartQuantity = cartItem?.quantity ?? 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-3.5 transition-colors duration-200 hover:border-white/40">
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

      {/* Card Body */}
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

        {cartQuantity > 0 ? (
          <div
            aria-label={`${product.title} quantity in cart`}
            className="flex h-10 w-full items-center justify-between rounded-xl border border-white/30 bg-[#141417] p-1"
          >
            <button
              type="button"
              onClick={() => updateQuantity(product.id, cartQuantity - 1)}
              aria-label={`Remove 1 ${product.title} from cart`}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#27272A] px-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#09090B]"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
              <span>1</span>
            </button>

            <span
              data-testid={`card-qty-${product.id}`}
              className="text-xs font-bold text-white tabular-nums"
            >
              {cartQuantity} in cart
            </span>

            <button
              type="button"
              onClick={() => updateQuantity(product.id, cartQuantity + 1)}
              aria-label={`Add 1 more ${product.title} to cart`}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-white px-3 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>1</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] text-xs font-bold tracking-[0.12em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        )}
      </div>
    </article>
  );
}
