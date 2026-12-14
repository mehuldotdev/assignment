"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ProductCard } from "./ProductCard";
import { StarRating } from "./StarRating";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const [activeSlide, setActiveSlide] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const slides = product.gallery;
  const currentSlide = slides[activeSlide] ?? slides[0];

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, { openDrawer: true });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FC]">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-[#0753A4]">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/?category=${product.category.toLowerCase()}`}
            className="hover:text-[#0753A4]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate font-semibold text-slate-800">
            {product.title}
          </span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:grid-cols-2 lg:p-8">
          {/* Image Carousel Section (Left) */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
              <Image
                src={currentSlide.src}
                alt={`${product.title} — ${currentSlide.label}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className={`object-contain p-6 transition-transform duration-300 ${
                  activeSlide === 1
                    ? "scale-115"
                    : activeSlide === 2
                    ? "scale-95 -rotate-3"
                    : "scale-100"
                }`}
              />

              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-[#0753A4] px-3 py-1 text-xs font-semibold text-white">
                  {product.badge}
                </span>
              )}

              <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-slate-200/70 backdrop-blur-xs">
                {currentSlide.label}
              </span>

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-[#0753A4] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-[#0753A4] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-3">
              {slides.map((slide, index) => {
                const isSelected = index === activeSlide;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Select image: ${slide.label}`}
                    aria-pressed={isSelected}
                    className={`group relative flex flex-col items-center overflow-hidden rounded-xl border bg-slate-50 p-2 text-center transition-all ${
                      isSelected
                        ? "border-[#0753A4] ring-2 ring-[#0753A4]/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="relative h-16 w-full">
                      <Image
                        src={slide.src}
                        alt={slide.label}
                        fill
                        sizes="120px"
                        className={`object-contain transition-transform ${
                          index === 1
                            ? "scale-115"
                            : index === 2
                            ? "scale-95 -rotate-3"
                            : "scale-100"
                        }`}
                      />
                    </div>
                    <span className="mt-1 line-clamp-1 text-[11px] font-medium text-slate-600">
                      {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details Section (Right) */}
          <div className="flex flex-col">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Link
                href={`/?category=${product.category.toLowerCase()}`}
                className="rounded-full bg-[#0753A4]/10 px-3 py-1 text-xs font-semibold text-[#0753A4] hover:bg-[#0753A4]/15"
              >
                {product.category}
              </Link>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {product.brand}
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                In Stock
              </span>
            </div>

            <h1 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {product.title}
            </h1>

            <div className="mb-4">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="md"
              />
            </div>

            <div className="mb-5 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-slate-900 tabular-nums">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-base font-medium text-slate-400 line-through tabular-nums">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                    Save {formatCurrency(savings)}
                  </span>
                </>
              )}
            </div>

            <p className="mb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            {/* Highlights */}
            <ul className="mb-6 space-y-2">
              {product.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0753A4]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Quantity & Add to Cart */}
            <div className="mb-6 flex flex-wrap items-center gap-3 border-y border-slate-100 py-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Qty
                </span>
                <div className="inline-flex h-11 items-center rounded-lg border border-slate-200 bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center text-slate-600 hover:text-slate-900"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span
                    data-testid="detail-quantity"
                    className="w-10 text-center text-sm font-bold text-slate-900 tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center text-slate-600 hover:text-slate-900"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0753A4] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#064487] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0753A4] focus-visible:ring-offset-2"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    <span>
                      Add to Cart • {formatCurrency(product.price * quantity)}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Specs Grid */}
            <div className="mb-5">
              <h2 className="mb-2.5 text-sm font-bold text-slate-900">
                Specifications
              </h2>
              <dl className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {key}
                    </dt>
                    <dd className="text-sm font-semibold text-slate-800">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
                <Truck className="h-4 w-4 text-[#0753A4]" />
                <span>Free express shipping on orders over $150</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
                <ShieldCheck className="h-4 w-4 text-[#0753A4]" />
                <span>30-day returns & 2-year warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section
          aria-labelledby="reviews-heading"
          className="mt-10 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h2
                id="reviews-heading"
                className="text-xl font-bold text-slate-900"
              >
                Customer Reviews
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Verified feedback from WhatBytes shoppers
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-2.5">
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <div>
                <StarRating rating={product.rating} showNumeric={false} size="md" />
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  Based on {product.reviewCount} reviews
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {product.reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-xl border border-slate-100 bg-slate-50/60 p-5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <StarRating rating={review.rating} showNumeric={false} size="sm" />
                  <time className="text-xs text-slate-400">{review.date}</time>
                </div>
                <h3 className="mb-1.5 text-sm font-bold text-slate-900">
                  {review.title}
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-600">
                  {review.comment}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {review.author}
                  </span>
                  {review.verified && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Verified Buyer
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="related-heading"
                className="text-xl font-bold text-slate-900"
              >
                More in {product.category}
              </h2>
              <Link
                href={`/?category=${product.category.toLowerCase()}`}
                className="text-sm font-semibold text-[#0753A4] hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
