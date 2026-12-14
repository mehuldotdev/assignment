"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StarRating } from "./StarRating";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, getItemQuantity, isHydrated } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const images =
    product.gallery.length > 0 ? product.gallery : [product.image];
  const inCartQty = isHydrated ? getItemQuantity(product.id) : 0;

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#0758A8] font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Products
          </Link>
          <span>/</span>
          <Link
            href={`/?category=${product.category.toLowerCase()}`}
            className="hover:text-[#0758A8] transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate">
            {product.title}
          </span>
        </nav>

        {/* Main Product Section */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section (left) */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-xl border border-slate-100 flex items-center justify-center p-6 overflow-hidden">
              <img
                src={images[activeImageIdx]}
                alt={`${product.title} view ${activeImageIdx + 1}`}
                className="w-full h-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:text-[#0758A8] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:text-[#0758A8] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Select image ${idx + 1}`}
                    className={`w-20 h-20 rounded-lg border-2 p-2 bg-white shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                      activeImageIdx === idx
                        ? "border-[#0758A8]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section (right) */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Link
                  href={`/?category=${product.category.toLowerCase()}`}
                  className="inline-block px-2.5 py-0.5 rounded-full bg-[#0758A8]/10 text-[#0758A8] text-xs font-semibold"
                >
                  {product.category}
                </Link>
                <span className="text-xs text-slate-500 font-medium">
                  Brand: {product.brand}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {product.title}
              </h1>

              <div className="mt-3 flex items-center gap-4">
                <span className="text-3xl font-bold text-slate-900">
                  ${product.price}
                </span>
                <StarRating
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  size="md"
                />
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Specs */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <h2 className="text-sm font-bold text-slate-900 mb-3">
                  Specifications
                </h2>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key}>
                      <dt className="text-xs text-slate-500">{key}</dt>
                      <dd className="font-medium text-slate-800">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Quantity selector + Add to Cart */}
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <label
                    htmlFor="pdp-quantity"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Quantity
                  </label>
                  <div className="inline-flex items-center border border-slate-200 rounded-md bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      id="pdp-quantity"
                      type="number"
                      min={1}
                      max={99}
                      value={quantity}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        if (Number.isFinite(v) && v >= 1) {
                          setQuantity(Math.min(99, Math.floor(v)));
                        }
                      }}
                      className="w-12 text-center text-sm font-semibold text-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      aria-label="Increase quantity"
                      className="p-2.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-w-[200px] self-end">
                  <button
                    type="button"
                    onClick={() => addToCart(product, quantity)}
                    className="w-full bg-[#0758A8] hover:bg-[#054587] text-white font-semibold py-3 px-6 rounded-md text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart — ${(product.price * quantity).toFixed(2)}
                  </button>
                </div>
              </div>

              {inCartQty > 0 && (
                <p className="text-xs text-[#0758A8] font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Currently {inCartQty} in your cart.{" "}
                  <Link href="/cart" className="underline font-semibold">
                    View Cart
                  </Link>
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#0758A8]" />
                  <span>Free shipping over $150</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0758A8]" />
                  <span>30-day easy returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section
          className="mt-10 bg-white rounded-xl border border-slate-100 shadow-sm p-5 sm:p-8"
          aria-label="Customer Reviews"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Customer Reviews
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                {product.rating} out of 5 based on {product.reviewCount} reviews
              </p>
            </div>
            <StarRating rating={product.rating} size="md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((review) => (
              <article
                key={review.id}
                className="p-4 rounded-lg border border-slate-100 bg-slate-50/70"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <StarRating rating={review.rating} />
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {review.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{review.comment}</p>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  {review.author}{" "}
                  {review.verified && (
                    <span className="text-[#0758A8]">• Verified Buyer</span>
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-10" aria-label="Related Products">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
