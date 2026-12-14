"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    toast,
    dismissToast,
    openDrawer,
  } = useCart();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <>
      {/* Toast feedback on Add to Cart */}
      {toast && !isDrawerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#022B5E] text-white px-4 py-3 rounded-lg shadow-lg border border-white/15 flex items-center gap-3 text-sm animate-in fade-in slide-in-from-bottom-2"
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="text-[#38BDF8] font-semibold hover:underline cursor-pointer"
          >
            View Cart
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
            onClick={closeDrawer}
          />

          {/* Panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#0758A8] text-white">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="text-lg font-bold">
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="p-1.5 rounded-md hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-3 text-slate-400">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="text-base font-semibold text-slate-800">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-slate-500 mt-1 max-w-xs">
                    Browse our catalog and add items to see them here.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 pb-4 border-b border-slate-100 last:border-b-0"
                  >
                    <Link
                      href={`/product/${product.id}`}
                      onClick={closeDrawer}
                      className="w-16 h-16 rounded-md border border-slate-100 bg-white p-1 shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${product.id}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-slate-900 hover:text-[#0758A8] truncate"
                        >
                          {product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-slate-500 mt-0.5">
                        ${product.price} each
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-slate-200 rounded-md">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Decrease ${product.title} quantity`}
                            className="p-1.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-slate-800">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Increase ${product.title} quantity`}
                            className="p-1.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-slate-900">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-lg font-bold text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {subtotal >= 150
                    ? "You unlocked Free Express Shipping!"
                    : `Add $${(150 - subtotal).toFixed(2)} more for Free Express Shipping`}
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="py-2.5 px-4 rounded-md border border-[#0758A8] text-[#0758A8] font-semibold text-sm text-center hover:bg-[#0758A8]/5 transition-colors"
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="py-2.5 px-4 rounded-md bg-[#0758A8] hover:bg-[#054587] text-white font-semibold text-sm text-center transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
