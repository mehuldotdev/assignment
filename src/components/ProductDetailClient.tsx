"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES, formatCurrency } from "@/lib/filters";
import type { Product } from "@/types/product";
import { MagneticButton, SpringPopBadge } from "./ui/MotionPrimitives";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

type PurchaseFrequency = "subscribe" | "one-time";

const SUBSCRIBE_DISCOUNT = 0.15;
const BUNDLE_DISCOUNT = 0.15;

const PDP_FAQS = [
  {
    num: "01.",
    question: "What is included in the 30-day money-back guarantee?",
    answer:
      "Try your order risk-free for 30 days from delivery. If it does not elevate your daily setup, initiate a prepaid return for a full refund with zero restocking fees.",
  },
  {
    num: "02.",
    question: "How does Subscribe & Save work?",
    answer:
      "Subscribe & Save locks in 15% off today and on future refreshes, includes priority warranty replacement, and lets you pause, skip, or cancel in one click.",
  },
  {
    num: "03.",
    question: "How fast is shipping and order dispatch?",
    answer:
      "All orders qualify for complimentary tracked shipping and ship within 24 business hours from our regional fulfillment hub.",
  },
  {
    num: "04.",
    question: "Are all specifications lab-tested and warranty backed?",
    answer:
      "Yes. Every item passes multi-point quality inspection and includes a comprehensive 2-year manufacturer hardware & craftsmanship warranty.",
  },
];

function MonochromeStars({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((index) => {
        const filled = rounded >= index;
        const half = !filled && rounded >= index - 0.5;
        return (
          <span key={index} className="relative inline-flex">
            <Star className={`${iconClass} fill-[#E5E5E5] text-[#E5E5E5]`} />
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: filled ? "100%" : "50%" }}
              >
                <Star
                  className={`${iconClass} fill-[#0A0A0A] text-[#0A0A0A]`}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { totalItems, addToCart, openDrawer } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [frequency, setFrequency] = useState<PurchaseFrequency>("subscribe");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const slides = product.gallery;
  const currentSlide = slides[activeSlide] ?? slides[0];

  // Pricing calculations for Subscribe & Save vs One-Time Purchase
  const subscribePrice = Number(
    (product.price * (1 - SUBSCRIBE_DISCOUNT)).toFixed(2)
  );
  const oneTimePrice = product.price;
  const activePrice = frequency === "subscribe" ? subscribePrice : oneTimePrice;
  const anchorPrice =
    product.originalPrice && product.originalPrice > activePrice
      ? product.originalPrice
      : frequency === "subscribe"
      ? product.price
      : null;

  const savePercent =
    anchorPrice && anchorPrice > activePrice
      ? Math.round(((anchorPrice - activePrice) / anchorPrice) * 100)
      : 0;

  // Floating top-left spec/usage pills (max 3 concise pills)
  const specEntries = Object.entries(product.specs).slice(0, 2);
  const floatingBadges = [
    ...(product.badge ? [product.badge] : [product.category]),
    ...specEntries.map(([key, val]) => `${key}: ${val}`),
  ].slice(0, 3);

  // Cross-sell companion product for Bundle & Save
  const bundleProduct =
    relatedProducts[0] ??
    PRODUCTS.find((candidate) => candidate.id !== product.id) ??
    product;
  const bundleDiscountedPrice = Number(
    (bundleProduct.price * (1 - BUNDLE_DISCOUNT)).toFixed(2)
  );

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handlePrimaryAddToCart = () => {
    addToCart(
      {
        ...product,
        price: activePrice,
      },
      quantity,
      { openDrawer: true }
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const handleBundleAddToCart = () => {
    addToCart(
      {
        ...bundleProduct,
        price: bundleDiscountedPrice,
      },
      1,
      { openDrawer: true }
    );
    setBundleAdded(true);
    window.setTimeout(() => setBundleAdded(false), 1600);
  };

  const trustAttributes = [
    { icon: Truck, label: "Free Shipping" },
    { icon: ShieldCheck, label: "2-Yr Warranty" },
    { icon: RotateCcw, label: "30-Day Returns" },
    { icon: Award, label: "Lab Tested" },
    { icon: Zap, label: "Fast Dispatch" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0A0A0A]">
      {/* AUREVÉ-style Clean White Sticky Navigation Bar (above announcement bar) */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Minimalist Menu Icon + Nav Links */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#0A0A0A] transition-colors hover:border-[#E5E5E5] hover:bg-[#F5F5F7] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5 stroke-[1.6]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.6]" />
              )}
            </button>
            <nav
              aria-label="Desktop categories"
              className="hidden items-center gap-5 md:flex"
            >
              {CATEGORIES.map((category) => (
                <Link
                  key={category}
                  href={
                    category === "All"
                      ? "/"
                      : `/?category=${category.toLowerCase()}`
                  }
                  className="text-[11px] font-medium tracking-[0.14em] text-[#525252] uppercase transition-colors hover:text-[#0A0A0A]"
                >
                  {category}
                </Link>
              ))}
            </nav>
          </div>

          {/* Centered Brand Logo */}
          <Link
            href="/"
            className="text-base font-bold tracking-[0.24em] text-[#0A0A0A] uppercase sm:text-lg"
          >
            WHATBYTES
          </Link>

          {/* Right: MY CART Pill with SpringPopBadge */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag with ${totalItems} items`}
              className="relative inline-flex h-9 items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#FFFFFF] px-3.5 text-[11px] font-bold tracking-[0.12em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#0A0A0A] hover:text-white"
            >
              <span>MY CART</span>
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.7]" aria-hidden="true" />
              {totalItems > 0 && (
                <SpringPopBadge
                  value={totalItems}
                  data-testid="pdp-bag-badge"
                  className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[10px] font-bold leading-none text-white tabular-nums"
                />
              )}
            </button>
          </div>
        </div>

        {/* Slim Solid Black Announcement Bar right below nav (AUREVÉ layout) */}
        <div className="w-full bg-[#0A0A0A] px-4 py-1.5 text-center text-white">
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase">
            FREE SHIPPING ON ALL ORDERS &nbsp;|&nbsp; DISCOVER YOUR SIGNATURE PICK
          </p>
        </div>

        {/* Slide-Down Minimalist Nav Drawer */}
        {menuOpen && (
          <div className="border-t border-[#E5E5E5] bg-[#FFFFFF] px-4 py-4 sm:px-6">
            <nav
              aria-label="Mobile menu"
              className="mx-auto flex max-w-6xl flex-col gap-2"
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase hover:bg-[#F5F5F7]"
              >
                Shop All Products
              </Link>
              {CATEGORIES.filter((c) => c !== "All").map((category) => (
                <Link
                  key={category}
                  href={`/?category=${category.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs font-medium tracking-[0.14em] text-[#525252] uppercase hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
                >
                  {category}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-medium tracking-[0.14em] text-[#525252] uppercase hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
              >
                View Cart ({totalItems})
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 sm:px-6 lg:px-8 lg:py-8">
        {/* AUREVÉ-style Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 pb-5 text-xs text-[#737373] sm:flex"
        >
          <Link href="/" className="hover:text-[#0A0A0A]">
            Home
          </Link>
          <span>&gt;</span>
          <Link
            href={`/?category=${product.category.toLowerCase()}`}
            className="hover:text-[#0A0A0A]"
          >
            {product.category}
          </Link>
          <span>&gt;</span>
          <span className="font-semibold text-[#0A0A0A]">Product details</span>
        </nav>

        {/* Top Fold: Edge-to-Edge Mobile CRO Flow / AUREVÉ Vertical-Thumb Gallery + Floating Buy Box */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          {/* 2. Full-Bleed Hero Gallery with Vertical Thumbnail Strip on Desktop */}
          <section
            aria-label="Product gallery"
            className="flex flex-col-reverse gap-3 lg:sticky lg:top-24 lg:flex-row lg:items-start"
          >
            {/* Vertical Thumbnail Strip (AUREVÉ style) */}
            <div className="hidden gap-2.5 sm:grid sm:grid-cols-3 lg:flex lg:w-20 lg:shrink-0 lg:flex-col">
              {slides.map((slide, index) => {
                const selected = index === activeSlide;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Select ${slide.label}`}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-1.5 text-center transition-all ${
                      selected
                        ? "border-[#0A0A0A] bg-[#FFFFFF] ring-1 ring-[#0A0A0A]"
                        : "border-[#E5E5E5] bg-[#F5F5F7] hover:border-[#0A0A0A]/40"
                    }`}
                  >
                    <div className="relative h-14 w-full overflow-hidden rounded-lg bg-[#F4F4F4]">
                      <Image
                        src={slide.src}
                        alt={slide.label}
                        fill
                        sizes="80px"
                        className={`object-contain p-1 ${
                          index === 1
                            ? "scale-115"
                            : index === 2
                            ? "scale-95 -rotate-3"
                            : "scale-100"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#F4F4F4] sm:rounded-2xl sm:border sm:border-[#E5E5E5]">
              <Image
                src={currentSlide.src}
                alt={`${product.title} — ${currentSlide.label}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className={`object-contain p-8 transition-transform duration-300 sm:p-10 ${
                  activeSlide === 1
                    ? "scale-115"
                    : activeSlide === 2
                    ? "scale-95 -rotate-3"
                    : "scale-100"
                }`}
              />

              {/* Floating Monochrome Spec / Usage Pills (Top-Left) */}
              <div className="absolute left-3.5 top-3.5 z-10 flex max-w-[85%] flex-wrap gap-1.5">
                {floatingBadges.map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase backdrop-blur-xs"
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Minimal Circular Carousel Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 text-[#0A0A0A] shadow-xs transition-all hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4 stroke-[1.8]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 text-[#0A0A0A] shadow-xs transition-all hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4 stroke-[1.8]" />
                  </button>
                </>
              )}

              {/* Sleek Pill-Shaped Pagination Dots */}
              {slides.length > 1 && (
                <div
                  aria-label="Gallery slides"
                  className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 px-2.5 py-1.5 backdrop-blur-xs"
                >
                  {slides.map((slide, index) => {
                    const active = index === activeSlide;
                    return (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        aria-label={`View ${slide.label}`}
                        aria-pressed={active}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          active
                            ? "w-6 bg-[#0A0A0A]"
                            : "w-1.5 bg-[#0A0A0A]/25 hover:bg-[#0A0A0A]/50"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Right / Below Gallery CRO Buy Box */}
          <div className="px-4 pb-8 pt-1 sm:rounded-2xl sm:border sm:border-[#E5E5E5] sm:bg-[#FFFFFF] sm:p-6">
            {/* 3. Social Proof & Value Proposition */}
            <div className="mb-3 flex items-center gap-2">
              <MonochromeStars rating={product.rating} size="sm" />
              <span className="text-xs font-semibold text-[#0A0A0A] tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <a
                href="#reviews-heading"
                className="text-xs text-[#525252] underline-offset-2 hover:text-[#0A0A0A] hover:underline tabular-nums"
              >
                ({product.reviewCount} Reviews)
              </a>
              <span className="ml-auto text-[10px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                {product.brand}
              </span>
            </div>

            <h1 className="mb-2 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              {product.title}
            </h1>

            <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[#525252]">
              {product.description}
            </p>

            {/* 3 Scannable Value Bullets */}
            <ul className="mb-6 space-y-2 border-b border-[#E5E5E5] pb-5">
              {product.highlights.slice(0, 3).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-[#0A0A0A]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-white">
                    <Check className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{highlight}</span>
                </li>
              ))}
            </ul>

            {/* 4. Anchor Pricing & Subscription Card */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  data-testid="pdp-active-price"
                  className="text-3xl font-bold tracking-tight text-[#0A0A0A] tabular-nums"
                >
                  {formatCurrency(activePrice)}
                </span>
                {anchorPrice && (
                  <span className="text-base font-medium text-[#737373] line-through tabular-nums">
                    {formatCurrency(anchorPrice)}
                  </span>
                )}
                {savePercent > 0 && (
                  <span
                    data-testid="pdp-save-badge"
                    className="rounded-full bg-[#0A0A0A] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase tabular-nums"
                  >
                    SAVE {savePercent}%
                  </span>
                )}
              </div>

              {/* Compact Quantity Selector */}
              <div className="inline-flex h-9 items-center rounded-lg border border-[#E5E5E5] bg-[#F5F5F7]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-8 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  data-testid="detail-quantity"
                  className="w-7 text-center text-xs font-bold text-[#0A0A0A] tabular-nums"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-8 items-center justify-center text-[#0A0A0A] hover:bg-[#E5E5E5]/60"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Frequency Selector */}
            <fieldset className="mb-6">
              <legend className="mb-3 text-[11px] font-bold tracking-[0.16em] text-[#0A0A0A] uppercase">
                Frequency
              </legend>

              <div className="space-y-3">
                {/* Subscribe & Save (Selected by Default) */}
                <label
                  className={`relative block cursor-pointer rounded-xl p-4 transition-all ${
                    frequency === "subscribe"
                      ? "border-[1.5px] border-[#0A0A0A] bg-[#FFFFFF] shadow-xs"
                      : "border border-[#E5E5E5] bg-[#F5F5F7]/50 hover:border-[#0A0A0A]/40"
                  }`}
                >
                  <span className="absolute -top-2.5 right-4 rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                    MOST POPULAR
                  </span>
                  <input
                    type="radio"
                    name="purchase-frequency"
                    value="subscribe"
                    checked={frequency === "subscribe"}
                    onChange={() => setFrequency("subscribe")}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          frequency === "subscribe"
                            ? "border-[#0A0A0A]"
                            : "border-[#A3A3A3]"
                        }`}
                      >
                        {frequency === "subscribe" && (
                          <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />
                        )}
                      </span>
                      <span className="text-sm font-bold text-[#0A0A0A]">
                        Subscribe &amp; Save
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-sm font-bold text-[#0A0A0A]">
                        {formatCurrency(subscribePrice)}
                      </span>
                      <span className="text-xs text-[#737373] line-through">
                        {formatCurrency(oneTimePrice)}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 pl-7 text-xs text-[#404040]">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                      <span>Save 15% on every scheduled order</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                      <span>Priority warranty &amp; VIP care support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                      <span>Pause, skip, or cancel anytime</span>
                    </li>
                  </ul>
                </label>

                {/* One-Time Purchase */}
                <label
                  className={`block cursor-pointer rounded-xl p-4 transition-all ${
                    frequency === "one-time"
                      ? "border-[1.5px] border-[#0A0A0A] bg-[#FFFFFF] shadow-xs"
                      : "border border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#0A0A0A]/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="purchase-frequency"
                    value="one-time"
                    checked={frequency === "one-time"}
                    onChange={() => setFrequency("one-time")}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          frequency === "one-time"
                            ? "border-[#0A0A0A]"
                            : "border-[#A3A3A3]"
                        }`}
                      >
                        {frequency === "one-time" && (
                          <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />
                        )}
                      </span>
                      <div>
                        <span className="block text-sm font-semibold text-[#0A0A0A]">
                          One-Time Purchase
                        </span>
                        <span className="text-xs text-[#737373]">
                          Standard single delivery
                        </span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#0A0A0A] tabular-nums">
                      {formatCurrency(oneTimePrice)}
                    </span>
                  </div>
                </label>
              </div>
            </fieldset>

            {/* 5. Primary CTA & Trust Strip */}
            <MagneticButton
              type="button"
              onClick={handlePrimaryAddToCart}
              data-testid="pdp-primary-cta"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#0A0A0A] px-6 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#262626] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>ADDED TO CART</span>
                </>
              ) : (
                <span>
                  ADD TO CART — {formatCurrency(activePrice * quantity)}
                </span>
              )}
            </MagneticButton>

            {/* Centered 30-Day Money-Back Guarantee */}
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0A0A0A]" />
              <span>30-DAY MONEY-BACK GUARANTEE</span>
            </p>

            {/* 5-Column Thin-Stroke Monochrome Circular Icons */}
            <div className="mt-5 grid grid-cols-5 gap-2 border-y border-[#E5E5E5] py-4">
              {trustAttributes.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 text-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F5F5F7] text-[#0A0A0A]">
                    <Icon className="h-4 w-4 stroke-[1.35]" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-medium leading-tight text-[#525252]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* 6. Cross-Sell 'Bundle & Save' Module */}
            <div
              aria-label="Bundle and save cross-sell"
              className="mt-6 rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] p-3.5"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.14em] text-[#0A0A0A] uppercase">
                  <Sparkles className="h-3 w-3" />
                  Bundle &amp; Save 15%
                </span>
                <span className="text-[10px] font-medium text-[#525252]">
                  Frequently paired
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/product/${bundleProduct.id}`}
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#FFFFFF]"
                >
                  <Image
                    src={bundleProduct.image}
                    alt={bundleProduct.title}
                    fill
                    sizes="64px"
                    className="object-contain p-1.5"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="mb-0.5 flex items-center gap-1.5">
                    <MonochromeStars rating={bundleProduct.rating} size="sm" />
                    <span className="text-[10px] text-[#525252] tabular-nums">
                      ({bundleProduct.reviewCount})
                    </span>
                  </div>
                  <Link
                    href={`/product/${bundleProduct.id}`}
                    className="block truncate text-sm font-bold text-[#0A0A0A] hover:underline"
                  >
                    {bundleProduct.title}
                  </Link>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-sm font-bold text-[#0A0A0A]">
                      {formatCurrency(bundleDiscountedPrice)}
                    </span>
                    <span className="text-xs text-[#737373] line-through">
                      {formatCurrency(bundleProduct.price)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBundleAddToCart}
                  data-testid="bundle-add-cta"
                  className="shrink-0 rounded-lg border-[1.5px] border-[#0A0A0A] bg-transparent px-3 py-2 text-[11px] font-bold tracking-[0.12em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#0A0A0A] hover:text-white"
                >
                  {bundleAdded ? "ADDED" : "ADD TO CART"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Below-the-Fold Editorial Sections */}
        <div className="space-y-12 px-4 pb-16 pt-8 sm:px-0">
          {/* Technical Specifications */}
          <section aria-labelledby="specs-heading">
            <h2
              id="specs-heading"
              className="mb-4 text-xs font-bold tracking-[0.18em] text-[#0A0A0A] uppercase"
            >
              Specifications
            </h2>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="bg-[#FFFFFF] p-4 sm:p-5">
                  <dt className="text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
                    {key}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Editorial 3-Pillar Obsidian Banner (inspired by reference image) */}
          <section
            aria-label="Brand quality pillars"
            className="grid grid-cols-1 gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:grid-cols-3 sm:p-8"
          >
            <div className="rounded-xl border border-white/15 p-5 text-center">
              <Sparkles className="mx-auto mb-3 h-5 w-5 stroke-[1.4]" />
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                Premium Material Selection
              </p>
            </div>
            <div className="rounded-xl border border-white/15 p-5 text-center">
              <ShieldCheck className="mx-auto mb-3 h-5 w-5 stroke-[1.4]" />
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                Rigorous Quality Control
              </p>
            </div>
            <div className="rounded-xl border border-white/15 p-5 text-center">
              <Award className="mx-auto mb-3 h-5 w-5 stroke-[1.4]" />
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                30-Day Risk-Free Trial
              </p>
            </div>
          </section>

          {/* Customer Reviews */}
          <section
            aria-labelledby="reviews-heading"
            className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5">
              <div>
                <h2
                  id="reviews-heading"
                  className="text-xl font-bold tracking-tight text-[#0A0A0A]"
                >
                  VERIFIED REVIEWS
                </h2>
                <p className="mt-1 text-sm text-[#525252]">
                  Real feedback from WhatBytes customers
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-2.5">
                <span className="text-2xl font-bold text-[#0A0A0A] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <div>
                  <MonochromeStars rating={product.rating} size="md" />
                  <p className="mt-0.5 text-xs text-[#525252] tabular-nums">
                    {product.reviewCount} Reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {product.reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl border border-[#E5E5E5] bg-[#F5F5F7]/60 p-5"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <MonochromeStars rating={review.rating} size="sm" />
                    <time className="text-xs text-[#737373]">
                      {review.date}
                    </time>
                  </div>
                  <h3 className="mb-1.5 text-sm font-bold text-[#0A0A0A]">
                    {review.title}
                  </h3>
                  <p className="mb-3 text-sm leading-relaxed text-[#525252]">
                    {review.comment}
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-[#0A0A0A]">
                      {review.author}
                    </span>
                    {review.verified && (
                      <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
                        Verified
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Editorial FAQ Accordion (inspired by reference image) */}
          <section
            aria-labelledby="faq-heading"
            className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E5E5E5] bg-[#F5F5F7] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <h2
                id="faq-heading"
                className="text-2xl font-bold tracking-tight text-[#0A0A0A] uppercase sm:text-3xl"
              >
                GOT QUESTIONS?
                <br />
                WE&apos;VE GOT ANSWERS!
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525252]">
                Everything you need to know about shipping, Subscribe &amp;
                Save flexibility, and warranty coverage.
              </p>
            </div>

            <div className="divide-y divide-[#E5E5E5] rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-5">
              {PDP_FAQS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.num} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#0A0A0A]">
                        <span className="mr-2 font-mono text-xs text-[#737373]">
                          {item.num}
                        </span>
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0A0A0A] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#525252]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section aria-labelledby="related-heading">
              <div className="mb-5 flex items-center justify-between">
                <h2
                  id="related-heading"
                  className="text-xl font-bold tracking-tight text-[#0A0A0A] uppercase"
                >
                  Top Picks in {product.category}
                </h2>
                <Link
                  href={`/?category=${product.category.toLowerCase()}`}
                  className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A] uppercase underline-offset-4 hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {relatedProducts.map((related) => (
                  <Link
                    key={related.id}
                    href={`/product/${related.id}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 transition-all hover:border-[#0A0A0A]"
                  >
                    <div className="relative mb-3 aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#F4F4F4]">
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
                      {related.brand}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold text-[#0A0A0A]">
                      {related.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <MonochromeStars rating={related.rating} size="sm" />
                        <span className="text-[11px] text-[#525252] tabular-nums">
                          {related.rating.toFixed(1)}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#0A0A0A] tabular-nums">
                        {formatCurrency(related.price)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Monochrome Editorial Footer */}
      <footer className="border-t border-[#E5E5E5] bg-[#0A0A0A] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-bold tracking-[0.22em] text-white uppercase"
          >
            WHATBYTES
          </Link>
          <div className="flex items-center gap-6 text-white/70">
            <Link href="/" className="hover:text-white">
              Catalog
            </Link>
            <Link href="/cart" className="hover:text-white">
              Cart
            </Link>
            <a href="#faq-heading" className="hover:text-white">
              FAQ
            </a>
          </div>
          <p className="text-white/60">© 2026 WhatBytes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
