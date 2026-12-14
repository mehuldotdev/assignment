"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import { Footer } from "./Footer";
import { Header } from "./Header";

const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 9.99;
const TAX_RATE = 0.08;
const PROMO_CODE = "WHATBYTES10";

export function CartPageClient() {
  const {
    items,
    totalItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const discount = promoApplied ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
  const estimatedTax = Number((discountedSubtotal * TAX_RATE).toFixed(2));
  const total = Number((discountedSubtotal + shipping + estimatedTax).toFixed(2));

  const handleApplyPromo = (event: React.FormEvent) => {
    event.preventDefault();
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError(`Try "${PROMO_CODE}" for 10% off`);
    }
  };

  const handleCheckout = () => {
    const id = `WB-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlacedId(id);
    clearCart();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FC]">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0753A4] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Shopping Cart
            </h1>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Cart</span>
            </button>
          )}
        </div>

        {orderPlacedId ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-xs">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Demo Order Confirmed
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Order reference{" "}
              <span className="font-mono font-semibold text-slate-900">
                {orderPlacedId}
              </span>{" "}
              has been recorded in this demo storefront and your cart has been
              cleared.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-lg bg-[#0753A4] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
            >
              Back to Product Listing
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-xs">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Your shopping cart is empty
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-slate-500">
              Browse our curated electronics, clothing, and home products to add
              items to your cart.
            </p>
            <Link
              href="/"
              className="mt-6 rounded-lg bg-[#0753A4] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
            {/* Cart Item List */}
            <section
              aria-label="Cart items"
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
            >
              <ul className="divide-y divide-slate-100">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <Link
                          href={`/product/${product.id}`}
                          className="text-base font-bold text-slate-900 hover:text-[#0753A4]"
                        >
                          {product.title}
                        </Link>
                        <span className="text-base font-bold text-slate-900 tabular-nums">
                          {formatCurrency(product.price * quantity)}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-slate-500">
                        {product.brand} • {product.category} •{" "}
                        {formatCurrency(product.price)} each
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Decrease ${product.title} quantity`}
                            className="flex h-full w-9 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-semibold text-slate-900 tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Increase ${product.title} quantity`}
                            className="flex h-full w-9 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Price Summary */}
            <aside
              aria-label="Order summary"
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                Price Summary
              </h2>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <dt>Subtotal ({totalItems} items)</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(subtotal)}
                  </dd>
                </div>

                {promoApplied && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <dt>Promo ({PROMO_CODE})</dt>
                    <dd className="font-semibold tabular-nums">
                      -{formatCurrency(discount)}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between text-slate-600">
                  <dt>Shipping</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {shipping === 0 ? (
                      <span className="text-emerald-700">Free</span>
                    ) : (
                      formatCurrency(shipping)
                    )}
                  </dd>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <dt>Estimated Tax (8%)</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(estimatedTax)}
                  </dd>
                </div>

                <div className="border-t border-slate-200 pt-3 flex items-center justify-between">
                  <dt className="text-base font-bold text-slate-900">Total</dt>
                  <dd className="text-xl font-bold text-slate-900 tabular-nums">
                    {formatCurrency(total)}
                  </dd>
                </div>
              </dl>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="mt-5">
                <label
                  htmlFor="promo-code"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600"
                >
                  <Tag className="h-3.5 w-3.5 text-[#0753A4]" />
                  <span>Promo Code (try {PROMO_CODE})</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(event) => setPromoInput(event.target.value)}
                    placeholder="Enter code"
                    className="h-9 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium uppercase text-slate-800 focus:border-[#0753A4] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0753A4] hover:text-[#0753A4]"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1 text-xs text-rose-600">{promoError}</p>
                )}
              </form>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-6 h-11 w-full rounded-lg bg-[#0753A4] text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
              >
                Place Demo Order • {formatCurrency(total)}
              </button>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
