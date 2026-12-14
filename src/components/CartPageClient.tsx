"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function CartPageClient() {
  const {
    items,
    totalItems,
    subtotal,
    isHydrated,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    clearCart();
    setOrderPlaced(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0758A8] hover:underline mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Shopping Cart ({isHydrated ? totalItems : 0})
            </h1>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs sm:text-sm font-medium text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {orderPlaced ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 sm:p-14 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Order Confirmed!
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
              Thank you for shopping with WhatBytes Store. Your demo order has
              been placed and your cart has been cleared.
            </p>
            <Link
              href="/"
              className="inline-block mt-6 bg-[#0758A8] hover:bg-[#054587] text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors"
            >
              Back to Products
            </Link>
          </div>
        ) : !isHydrated ? (
          <div className="bg-white rounded-xl border border-slate-100 p-12 text-center text-sm text-slate-500">
            Loading your cart...
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-100 p-12 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Your cart is empty
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              Looks like you haven&apos;t added anything yet. Explore our
              catalog to find electronics, apparel, and home essentials.
            </p>
            <Link
              href="/"
              className="inline-block mt-6 bg-[#0758A8] hover:bg-[#054587] text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <Link
                    href={`/product/${product.id}`}
                    className="w-24 h-24 rounded-lg border border-slate-100 bg-white p-2 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${product.id}`}
                          className="text-base font-bold text-slate-900 hover:text-[#0758A8] transition-colors"
                        >
                          {product.title}
                        </Link>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {product.category} • ${product.price} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.title}`}
                        className="text-slate-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-200 rounded-md">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease ${product.title} quantity`}
                          className="p-2 text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-semibold text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase ${product.title} quantity`}
                          className="p-2 text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-base font-bold text-slate-900">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Summary */}
            <aside
              className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 space-y-4"
              aria-label="Order Summary"
            >
              <h2 className="text-lg font-bold text-slate-900">
                Price Summary
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-medium text-slate-900">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-slate-900">
                    ${tax.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Total</span>
                <span className="text-xl font-bold text-[#0758A8]">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full bg-[#0758A8] hover:bg-[#054587] text-white font-semibold py-3 rounded-md text-sm transition-colors cursor-pointer"
              >
                Place Order
              </button>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
