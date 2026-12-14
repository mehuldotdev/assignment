"use client";

import React, { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  Award,
  SearchX,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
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
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0A0A0A]">
      <Header
        searchQuery={filters.query}
        onSearchChange={(query) => updateFilters({ query })}
      />

      {/* Editorial Hero Strip (inspired by reference image) */}
      <section className="border-b border-[#E5E5E5] bg-[#F5F5F7]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-7 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="mb-1.5 text-[10px] font-bold tracking-[0.2em] text-[#737373] uppercase">
              Curated Essentials • 2026 Collection
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0A0A0A] uppercase sm:text-3xl">
              Discover Everything You Need in One Place
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => updateFilters({ category })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? "bg-[#0A0A0A] text-white"
                      : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile Filters Toggle */}
        <div className="mb-5 flex items-center justify-between lg:hidden">
          <span className="text-xs font-bold tracking-[0.14em] text-[#737373] uppercase">
            {filteredProducts.length} Items
          </span>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-xs font-bold tracking-[0.1em] text-[#0A0A0A] uppercase hover:border-[#0A0A0A]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Filters"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_1fr]">
          {/* Left Sidebar */}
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
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0A0A0A] uppercase sm:text-2xl">
                  Product Listing
                </h1>
                <p className="mt-0.5 text-xs font-medium text-[#737373] tabular-nums">
                  Showing{" "}
                  <span className="font-bold text-[#0A0A0A]">
                    {filteredProducts.length}
                  </span>{" "}
                  of {PRODUCTS.length} products
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-[#737373] uppercase"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sort</span>
                </label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(event) =>
                    updateFilters({ sort: event.target.value as SortOption })
                  }
                  className="h-9 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 text-xs font-semibold text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0A0A0A] bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 text-xs font-bold tracking-wide text-[#737373] uppercase underline-offset-2 hover:text-[#0A0A0A] hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid or Conditional Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E5E5] bg-[#F5F5F7] px-6 py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A]">
                  <SearchX className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-[#0A0A0A] uppercase">
                  No products found
                </h2>
                <p className="mt-1.5 max-w-md text-sm text-[#525252]">
                  No items matched your current search or filter combination.
                  Try widening your price range or resetting filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#262626]"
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

        {/* Editorial 3-Pillar Quality Banner */}
        <section
          aria-label="Storefront guarantees"
          className="mt-14 grid grid-cols-1 gap-4 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:grid-cols-3 sm:p-8"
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
              30-Day Risk-Free Guarantee
            </p>
          </div>
        </section>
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
