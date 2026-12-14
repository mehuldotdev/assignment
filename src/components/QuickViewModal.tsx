"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { StarRating } from "./StarRating";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity, { openDrawer: true });
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 250);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] shadow-2xl md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Product Image */}
        <div className="relative flex min-h-64 items-center justify-center bg-[#F4F4F4] p-6">
          <div className="relative aspect-[5/4] w-full">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-contain"
            />
          </div>
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[#0A0A0A] px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
              {product.badge}
            </span>
          )}
        </div>

        {/* Right: Quick Specs & Actions */}
        <div className="flex flex-col p-6">
          <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#737373] uppercase">
            <span>{product.brand}</span>
            <span>•</span>
            <span>{product.category}</span>
          </div>

          <h2
            id="quick-view-title"
            className="mb-2 text-xl font-bold tracking-tight text-[#0A0A0A]"
          >
            {product.title}
          </h2>

          <div className="mb-3">
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />
          </div>

          <div className="mb-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-[#0A0A0A] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm font-medium text-[#737373] line-through tabular-nums">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mb-4 text-sm leading-relaxed text-[#525252]">
            {product.description}
          </p>

          <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] p-3">
            {Object.entries(product.specs)
              .slice(0, 4)
              .map(([key, val]) => (
                <div key={key}>
                  <dt className="text-[10px] font-bold tracking-[0.1em] text-[#737373] uppercase">
                    {key}
                  </dt>
                  <dd className="truncate text-xs font-semibold text-[#0A0A0A]">
                    {val}
                  </dd>
                </div>
              ))}
          </div>

          <div className="mt-auto space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 items-center rounded-lg border border-[#E5E5E5] bg-[#F5F5F7]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-9 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-[#0A0A0A] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-9 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-4 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#262626]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      Add to Cart • {formatCurrency(product.price * quantity)}
                    </span>
                  </>
                )}
              </button>
            </div>

            <Link
              href={`/product/${product.id}`}
              onClick={onClose}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] py-2 text-xs font-bold tracking-[0.08em] text-[#0A0A0A] uppercase transition-colors hover:border-[#0A0A0A]"
            >
              <span>View Full Product Page & Reviews</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
