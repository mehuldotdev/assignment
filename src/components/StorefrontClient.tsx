"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, X } from "lucide-react";
import { MAX_PRICE, PRODUCTS } from "@/data/products";
import {
  buildFilterQueryString,
  DEFAULT_FILTER_STATE,
  filterAndSortProducts,
  FilterState,
  parseFiltersFromSearchParams,
} from "@/lib/filters";
import { CategoryFilter, SortOption } from "@/types/product";
import { Header } from "./Header";
import { FilterSidebar } from "./FilterSidebar";
import { ProductCard } from "./ProductCard";
import { Footer } from "./Footer";

export function StorefrontClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<FilterState>(() =>
    parseFiltersFromSearchParams(searchParams)
  );

  // Sync state when URL query changes externally (e.g. footer links, browser back/forward)
  useEffect(() => {
    setFilters(parseFiltersFromSearchParams(searchParams));
  }, [searchParams]);

  const updateFilters = useCallback(
    (updater: (prev: FilterState) => FilterState) => {
      setFilters((prev) => {
        const next = updater(prev);
        const qs = buildFilterQueryString(next);
        router.replace(`${pathname}${qs}`, { scroll: false });
        return next;
      });
    },
    [pathname, router]
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters),
    [filters]
  );

  const hasActiveFilters =
    filters.category !== "All" ||
    filters.maxPrice < MAX_PRICE ||
    filters.minPrice > 0 ||
    filters.search.trim() !== "" ||
    filters.brand !== "All" ||
    filters.sort !== "featured";

  const handleReset = () => {
    setFilters(DEFAULT_FILTER_STATE);
    router.replace(pathname, { scroll: false });
  };

  const isDefaultUnfilteredView =
    filters.category === "All" &&
    filters.maxPrice === MAX_PRICE &&
    filters.minPrice === 0 &&
    filters.search.trim() === "" &&
    filters.brand === "All" &&
    filters.sort === "featured";

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      <Header
        searchQuery={filters.search}
        onSearchChange={(q) =>
          updateFilters((prev) => ({ ...prev, search: q }))
        }
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8">
        <div className="flex flex-col lg:flex-row gap-7 items-start">
          <FilterSidebar
            category={filters.category}
            maxPrice={filters.maxPrice}
            brand={filters.brand}
            onCategoryChange={(category: CategoryFilter) =>
              updateFilters((prev) => ({ ...prev, category }))
            }
            onMaxPriceChange={(maxPrice: number) =>
              updateFilters((prev) => ({ ...prev, maxPrice }))
            }
            onBrandChange={(brand: string) =>
              updateFilters((prev) => ({ ...prev, brand }))
            }
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
          />

          <section className="flex-1 w-full" aria-label="Product Listing">
            {/* Heading + Sort Control */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h1 className="text-2xl sm:text-[28px] font-bold text-[#0F172A] tracking-tight">
                  Product Listing
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="text-xs font-medium text-slate-600"
                >
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) =>
                    updateFilters((prev) => ({
                      ...prev,
                      sort: e.target.value as SortOption,
                    }))
                  }
                  className="px-3 py-1.5 rounded-md border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0758A8]/30 focus:border-[#0758A8]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {filters.category !== "All" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFilters((prev) => ({ ...prev, category: "All" }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0758A8]/10 text-[#0758A8] text-xs font-semibold hover:bg-[#0758A8]/15 cursor-pointer"
                  >
                    Category: {filters.category}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {filters.maxPrice < MAX_PRICE && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFilters((prev) => ({
                        ...prev,
                        maxPrice: MAX_PRICE,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0758A8]/10 text-[#0758A8] text-xs font-semibold hover:bg-[#0758A8]/15 cursor-pointer"
                  >
                    Price: $0 – ${filters.maxPrice}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {filters.brand !== "All" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFilters((prev) => ({ ...prev, brand: "All" }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0758A8]/10 text-[#0758A8] text-xs font-semibold hover:bg-[#0758A8]/15 cursor-pointer"
                  >
                    Brand: {filters.brand}
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {filters.search.trim() !== "" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFilters((prev) => ({ ...prev, search: "" }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0758A8]/10 text-[#0758A8] text-xs font-semibold hover:bg-[#0758A8]/15 cursor-pointer"
                  >
                    Search: &ldquo;{filters.search.trim()}&rdquo;
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-slate-500 hover:text-[#0758A8] underline ml-1 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                  <PackageSearch className="w-7 h-7" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  No products found
                </h2>
                <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                  We couldn&apos;t find any products matching your current
                  search or filter criteria. Try adjusting your price range or
                  category.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 bg-[#0758A8] hover:bg-[#054587] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    featuredSpan={
                      Boolean(product.featured) && isDefaultUnfilteredView
                    }
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
