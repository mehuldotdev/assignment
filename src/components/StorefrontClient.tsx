"use client";

import React, { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, SearchX, SlidersHorizontal, X } from "lucide-react";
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

export function StorefrontClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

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
    <div className="flex min-h-screen flex-col bg-[#F6F8FC]">
      <Header
        searchQuery={filters.query}
        onSearchChange={(query) => updateFilters({ query })}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile Category Quick Pills + Filters Drawer Button */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 lg:hidden">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((category) => {
              const active = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => updateFilters({ category })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0753A4] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0753A4]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:border-[#0753A4] hover:text-[#0753A4]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "More Filters"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_1fr]">
          {/* Left Sidebar (always visible on lg+, toggleable on mobile) */}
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

          {/* Right Section: Product Listing */}
          <section aria-label="Product listing">
            {/* Heading + Sort Control */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Product Listing
                </h1>
                <p className="mt-1 text-sm text-slate-500 tabular-nums">
                  Showing{" "}
                  <span className="font-semibold text-slate-800">
                    {filteredProducts.length}
                  </span>{" "}
                  of {PRODUCTS.length} products
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sort by</span>
                </label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(event) =>
                    updateFilters({ sort: event.target.value as SortOption })
                  }
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-xs focus:border-[#0753A4] focus:outline-none focus:ring-2 focus:ring-[#0753A4]/20"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </div>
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0753A4]/25 bg-[#0753A4]/8 px-3 py-1 text-xs font-semibold text-[#0753A4] transition-colors hover:bg-[#0753A4]/15"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 text-xs font-semibold text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid or Conditional Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-xs">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <SearchX className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  No products found
                </h2>
                <p className="mt-1.5 max-w-md text-sm text-slate-500">
                  No items matched your current search or filter combination.
                  Try widening your price range or resetting filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-lg bg-[#0753A4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064487]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
