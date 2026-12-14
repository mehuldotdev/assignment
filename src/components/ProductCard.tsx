"use client";

import React from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { StarRating } from "./StarRating";
import { ProductIcon } from "./ProductIcon";

interface ProductCardProps {
  product: Product;
  featuredSpan?: boolean;
}

export function ProductCard({ product, featuredSpan = false }: ProductCardProps) {
  const { addToCart, getItemQuantity, isHydrated } = useCart();
  const inCartQty = isHydrated ? getItemQuantity(product.id) : 0;

  if (featuredSpan) {
    return (
      <article className="lg:col-span-2 bg-white rounded-xl p-5 shadow-[0_1px_4px_rgba(15,23,42,0.06)] hover:shadow-md transition-shadow border border-slate-100 flex flex-col sm:flex-row gap-6 items-center">
        <Link
          href={`/product/${product.id}`}
          className="w-full sm:w-5/12 aspect-square bg-[#EFF6FF] rounded-lg flex items-center justify-center overflow-hidden p-6 shrink-0 group"
        >
          <ProductIcon
            icon={product.icon}
            size="lg"
            className="group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="flex-1 flex flex-col justify-between w-full">
          <div>
            <Link
              href={`/product/${product.id}`}
              className="text-xl sm:text-2xl font-bold text-slate-900 hover:text-[#0758A8] transition-colors"
            >
              {product.title}
            </Link>
            <p className="text-xl font-bold text-slate-900 mt-1">
              ${product.price}
            </p>
            <div className="mt-2">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="md"
              />
            </div>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3">
              {product.description}
            </p>
            <div className="mt-3 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Category:</span>{" "}
              {product.category}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="flex-1 sm:flex-none sm:min-w-[180px] bg-[#0758A8] hover:bg-[#054587] text-white font-semibold py-2.5 px-5 rounded-md text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {inCartQty > 0 ? (
                <>
                  <Check className="w-4 h-4" />
                  Add Another ({inCartQty})
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
            <Link
              href={`/product/${product.id}`}
              className="text-sm font-medium text-[#0758A8] hover:underline px-2 py-2"
            >
              Details
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-xl p-4 shadow-[0_1px_4px_rgba(15,23,42,0.06)] hover:shadow-md transition-shadow border border-slate-100 flex flex-col justify-between">
      <div>
        <Link
          href={`/product/${product.id}`}
          className="aspect-square bg-[#EFF6FF] rounded-lg overflow-hidden mb-3 p-4 flex items-center justify-center group"
        >
          <ProductIcon
            icon={product.icon}
            size="md"
            className="group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <Link
          href={`/product/${product.id}`}
          className="block font-semibold text-slate-900 text-[15px] hover:text-[#0758A8] transition-colors line-clamp-1"
        >
          {product.title}
        </Link>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="font-bold text-slate-900 text-base">${product.price}</p>
          <StarRating rating={product.rating} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, 1)}
        className="mt-3 w-full bg-[#0758A8] hover:bg-[#054587] text-white font-medium py-2 px-3 rounded-md text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
      >
        {inCartQty > 0 ? (
          <>
            <Plus className="w-3.5 h-3.5" />
            Add to Cart ({inCartQty})
          </>
        ) : (
          "Add to Cart"
        )}
      </button>
    </article>
  );
}
