"use client";

import React, { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { BRANDS, PRODUCTS } from "@/data/products";
import {
  buildFilterSearchParams,
  CATEGORIES,
  DEFAULT_FILTER_STATE,
  filterAndSortProducts,
  parseFilterParams,
  PRICE_MAX,
  PRICE_MIN,
} from "@/lib/filters";
import type { CategoryFilter, FilterState, Product, SortOption } from "@/types/product";
import { FilterSidebar } from "./FilterSidebar";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";
import { UnboxingIntro } from "./UnboxingIntro";

export function StorefrontClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [introKey, setIntroKey] = useState(0);
  const [replayIntro, setReplayIntro] = useState(false);

  const filters = useMemo(
    () => parseFilterParams(searchParams, BRANDS),
    [searchParams]
  );

  const updateFilters = useCallback(
    (patch: Partial<FilterState>) => {
      const next: FilterState = { ...filters, ...patch };
      const nextParams = buildFilterSearchParams(next);
      const queryString = nextParams.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.replace(targetUrl, { scroll: false });
    },
    [filters, pathname, router]
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters),
    [filters]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: PRODUCTS.length,
      Electronics: 0,
      Clothing: 0,
      Home: 0,
    };
    for (const product of PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, []);

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];
    if (filters.category !== "All") {
      chips.push({
        key: "category",
        label: `Category: ${filters.category}`,
        onClear: () => updateFilters({ category: "All" }),
      });
    }
    if (filters.brand !== "All") {
      chips.push({
        key: "brand",
        label: `Brand: ${filters.brand}`,
        onClear: () => updateFilters({ brand: "All" }),
      });
    }
    if (filters.minPrice !== PRICE_MIN || filters.maxPrice !== PRICE_MAX) {
      chips.push({
        key: "price",
        label: `Price: $${filters.minPrice} – $${filters.maxPrice}`,
        onClear: () =>
          updateFilters({ minPrice: PRICE_MIN, maxPrice: PRICE_MAX }),
      });
    }
    if (filters.query) {
      chips.push({
        key: "query",
        label: `Search: "${filters.query}"`,
        onClear: () => updateFilters({ query: "" }),
      });
    }
    if (filters.sort !== DEFAULT_FILTER_STATE.sort) {
      const sortLabels: Record<SortOption, string> = {
        featured: "Featured",
        "price-asc": "Price: Low to High",
        "price-desc": "Price: High to Low",
        "rating-desc": "Top Rated",
      };
      chips.push({
        key: "sort",
        label: `Sort: ${sortLabels[filters.sort]}`,
        onClear: () => updateFilters({ sort: "featured" }),
      });
    }
    return chips;
  }, [filters, updateFilters]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0E0E10] text-white">
      {/* d3motion-pro Shopping Box Unboxing Intro */}
      <UnboxingIntro
        key={introKey}
        forceShow={replayIntro}
        onComplete={() => setReplayIntro(false)}
      />

      <Header
        searchQuery={filters.query}
        onSearchChange={(query) => updateFilters({ query })}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Mobile Filters Toggle */}
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="text-xs font-semibold text-[#A1A1AA] tabular-nums">
            {filteredProducts.length} Products
          </span>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex items-center gap-2 rounded-full border border-[#2A2A2E] bg-[#1C1C20] px-4 py-2 text-xs font-semibold text-white"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Filters"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[270px_1fr]">
          {/* Left Sidebar (LUXORA Accordion Filters) */}
          <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>
            <FilterSidebar
              filters={filters}
              brands={BRANDS}
              categoryCounts={categoryCounts}
              onCategoryChange={(category) => updateFilters({ category })}
              onPriceRangeChange={(minPrice, maxPrice) =>
                updateFilters({ minPrice, maxPrice })
              }
              onBrandChange={(brand) => updateFilters({ brand })}
              onReset={resetFilters}
            />
          </div>

          {/* Right Product Area */}
          <section aria-label="Product listing">
            {/* LUXORA-style Horizontal Category Pills + Sort + Replay Intro */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((category) => {
                  const active = filters.category === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => updateFilters({ category })}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        active
                          ? "bg-[#FFFFFF] text-[#09090B] shadow-sm"
                          : "border border-[#2A2A2E] bg-[#1C1C20] text-[#A1A1AA] hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReplayIntro(true);
                    setIntroKey((k) => k + 1);
                  }}
                  title="Replay unboxing intro"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#2A2A2E] bg-[#1C1C20] px-3 text-[11px] font-semibold text-[#A1A1AA] transition-colors hover:border-white/40 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span className="hidden sm:inline">Intro</span>
                </button>

                <div className="flex items-center gap-1.5 rounded-full border border-[#2A2A2E] bg-[#1C1C20] px-3">
                  <ArrowUpDown
                    className="h-3.5 w-3.5 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                  <label htmlFor="sort-select" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="sort-select"
                    value={filters.sort}
                    onChange={(event) =>
                      updateFilters({ sort: event.target.value as SortOption })
                    }
                    className="h-9 bg-transparent text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="featured" className="bg-[#18181B]">
                      Featured
                    </option>
                    <option value="price-asc" className="bg-[#18181B]">
                      Price: Low to High
                    </option>
                    <option value="price-desc" className="bg-[#18181B]">
                      Price: High to Low
                    </option>
                    <option value="rating-desc" className="bg-[#18181B]">
                      Top Rated
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Listing Header */}
            <div className="mb-4 flex items-baseline justify-between">
              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Product Listing
              </h1>
              <p className="text-xs text-[#A1A1AA] tabular-nums">
                Showing{" "}
                <span className="font-semibold text-white">
                  {filteredProducts.length}
                </span>{" "}
                of {PRODUCTS.length}
              </p>
            </div>

            {/* Active Filter Chips */}
            {activeChips.length > 0 && (
              <div
                aria-label="Active filters"
                className="mb-5 flex flex-wrap items-center gap-2"
              >
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onClear}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1C1C20] px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#09090B]"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 text-xs font-semibold text-[#A1A1AA] underline-offset-2 hover:text-white hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid or Conditional Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#2A2A2E] bg-[#18181B] px-6 py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#2A2A2E] bg-[#1C1C20] text-white">
                  <SearchX className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-white">
                  No products found
                </h2>
                <p className="mt-1.5 max-w-md text-sm text-[#A1A1AA]">
                  No items matched your current search or filter combination.
                  Try widening your price range or resetting filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />

      <QuickViewModal
        key={quickViewProduct?.id ?? "closed"}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
