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
    <div className="flex min-h-screen flex-col bg-[#0E0E10] text-white">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2A2A2E] pb-5">
          <div>
            <Link
              href="/"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#A1A1AA] uppercase hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
              Shopping Cart
            </h1>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2A2A2E] bg-[#18181B] px-4 py-2 text-xs font-bold tracking-[0.1em] text-[#A1A1AA] uppercase transition-colors hover:border-white hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Cart</span>
            </button>
          )}
        </div>

        {orderPlacedId && items.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#09090B]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-bold text-white uppercase">
              Demo Order Confirmed
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Order reference{" "}
              <span className="font-mono font-bold text-white">
                {orderPlacedId}
              </span>{" "}
              has been recorded in this demo storefront and your cart has been
              cleared.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-full bg-white px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7]"
            >
              Back to Product Listing
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#2A2A2E] bg-[#18181B] px-6 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#2A2A2E] bg-[#141417] text-white">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-white uppercase">
              Your shopping cart is empty
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#A1A1AA]">
              Browse our curated electronics, clothing, and home products to add
              items to your cart.
            </p>
            <Link
              href="/"
              className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
            {/* Cart Item List */}
            <section
              aria-label="Cart items"
              className="overflow-hidden rounded-2xl border border-[#2A2A2E] bg-[#18181B]"
            >
              <ul className="divide-y divide-[#2A2A2E]">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#2A2A2E] bg-[#F4F4F4]"
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="96px"
                        className="object-contain p-2"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <Link
                          href={`/product/${product.id}`}
                          className="text-base font-bold text-white hover:underline"
                        >
                          {product.title}
                        </Link>
                        <span className="text-base font-bold text-white tabular-nums">
                          {formatCurrency(product.price * quantity)}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-[#A1A1AA]">
                        {product.brand} • {product.category} •{" "}
                        {formatCurrency(product.price)} each
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex h-9 items-center rounded-lg border border-[#2A2A2E] bg-[#141417]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Decrease ${product.title} quantity`}
                            className="flex h-full w-9 items-center justify-center text-white hover:bg-white/10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-bold text-white tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Increase ${product.title} quantity`}
                            className="flex h-full w-9 items-center justify-center text-white hover:bg-white/10"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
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
              className="rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-6"
            >
              <h2 className="mb-4 text-sm font-bold tracking-[0.16em] text-white uppercase">
                Price Summary
              </h2>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#A1A1AA]">
                  <dt>Subtotal ({totalItems} items)</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {formatCurrency(subtotal)}
                  </dd>
                </div>

                {promoApplied && (
                  <div className="flex items-center justify-between text-white">
                    <dt>Promo ({PROMO_CODE})</dt>
                    <dd className="font-semibold tabular-nums">
                      -{formatCurrency(discount)}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between text-[#A1A1AA]">
                  <dt>Shipping</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {shipping === 0 ? "Free" : formatCurrency(shipping)}
                  </dd>
                </div>

                <div className="flex items-center justify-between text-[#A1A1AA]">
                  <dt>Estimated Tax (8%)</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {formatCurrency(estimatedTax)}
                  </dd>
                </div>

                <div className="flex items-center justify-between border-t border-[#2A2A2E] pt-3">
                  <dt className="text-base font-bold text-white">Total</dt>
                  <dd className="text-xl font-bold text-white tabular-nums">
                    {formatCurrency(total)}
                  </dd>
                </div>
              </dl>

              <form onSubmit={handleApplyPromo} className="mt-5">
                <label
                  htmlFor="promo-code"
                  className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[#A1A1AA] uppercase"
                >
                  <Tag className="h-3.5 w-3.5 text-white" />
                  <span>Promo Code (try {PROMO_CODE})</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(event) => setPromoInput(event.target.value)}
                    placeholder="Enter code"
                    className="h-9 flex-1 rounded-lg border border-[#2A2A2E] bg-[#141417] px-3 text-xs font-medium uppercase text-white placeholder:text-[#71717A] focus:border-white/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-lg border border-white/60 px-3 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-white hover:text-[#09090B]"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1 text-xs text-[#A1A1AA]">{promoError}</p>
                )}
              </form>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-6 h-11 w-full rounded-xl bg-white text-xs font-bold tracking-[0.16em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7]"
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
