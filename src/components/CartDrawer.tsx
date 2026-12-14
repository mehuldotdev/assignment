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
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0753A4]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="text-lg font-bold text-slate-900"
            >
              Your Cart
            </h2>
            <span className="rounded-full bg-[#0753A4]/10 px-2.5 py-0.5 text-xs font-bold text-[#0753A4] tabular-nums">
              {totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-700">
            <Truck className="h-4 w-4 text-[#0753A4]" aria-hidden="true" />
            {remainingForFreeShipping === 0 ? (
              <span className="font-semibold text-emerald-700">
                Unlocked: Free Express Shipping!
              </span>
            ) : (
              <span>
                Add{" "}
                <strong className="text-slate-900 tabular-nums">
                  {formatCurrency(remainingForFreeShipping)}
                </strong>{" "}
                more for Free Express Shipping
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#0753A4] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="text-base font-bold text-slate-900">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Explore Electronics, Clothing, and Home essentials to add items
                here.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-5 rounded-lg bg-[#0753A4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    href={`/product/${product.id}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeDrawer}
                        className="truncate text-sm font-bold text-slate-900 hover:text-[#0753A4]"
                      >
                        {product.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.title} from cart`}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-xs text-slate-500">
                      {product.brand} • {formatCurrency(product.price)}
                    </span>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex h-7 items-center rounded-md border border-slate-200 bg-slate-50">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease ${product.title} quantity`}
                          className="flex h-full w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-slate-900 tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase ${product.title} quantity`}
                          className="flex h-full w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-slate-900 tabular-nums">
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
          <div className="border-t border-slate-200 bg-slate-50 p-5">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="text-lg font-bold text-slate-900 tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="mb-4 text-xs text-slate-500">
              Shipping & estimated taxes calculated on the Cart page.
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={closeDrawer}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Continue Shopping
              </button>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0753A4] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
              >
                <span>View Full Cart</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
