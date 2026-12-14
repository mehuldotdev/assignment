"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";

const FREE_SHIPPING_THRESHOLD = 150;

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/55 backdrop-blur-xs"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#E5E5E5] bg-[#FFFFFF] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0A0A0A]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="text-sm font-bold tracking-[0.16em] text-[#0A0A0A] uppercase"
            >
              Your Bag
            </h2>
            <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
              {totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-full p-1.5 text-[#737373] transition-colors hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="border-b border-[#E5E5E5] bg-[#F5F5F7] px-5 py-3">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[#525252]">
            <Truck className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
            {remainingForFreeShipping === 0 ? (
              <span className="font-bold text-[#0A0A0A]">
                Unlocked: Free Express Shipping!
              </span>
            ) : (
              <span>
                Add{" "}
                <strong className="text-[#0A0A0A] tabular-nums">
                  {formatCurrency(remainingForFreeShipping)}
                </strong>{" "}
                more for Free Express Shipping
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5E5]">
            <div
              className="h-full rounded-full bg-[#0A0A0A] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F5F5F7] text-[#737373]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="text-base font-bold text-[#0A0A0A] uppercase">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#525252]">
                Explore Electronics, Clothing, and Home essentials to add items
                here.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-5 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#262626]"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E5E5]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    href={`/product/${product.id}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F4F4F4]"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeDrawer}
                        className="truncate text-sm font-bold text-[#0A0A0A] hover:underline"
                      >
                        {product.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.title} from cart`}
                        className="rounded p-1 text-[#737373] transition-colors hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-xs text-[#737373]">
                      {product.brand} • {formatCurrency(product.price)}
                    </span>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex h-7 items-center rounded-md border border-[#E5E5E5] bg-[#F5F5F7]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease ${product.title} quantity`}
                          className="flex h-full w-7 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#0A0A0A] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase ${product.title} quantity`}
                          className="flex h-full w-7 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#0A0A0A] tabular-nums">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E5E5E5] bg-[#F5F5F7] p-5">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-[#525252]">Subtotal</span>
              <span className="text-lg font-bold text-[#0A0A0A] tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="mb-4 text-xs text-[#737373]">
              Shipping &amp; estimated taxes calculated on the Cart page.
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={closeDrawer}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0A0A0A] bg-[#FFFFFF] px-4 text-xs font-bold tracking-[0.12em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#F5F5F7]"
              >
                Continue
              </button>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#262626]"
              >
                <span>View Full Cart</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
