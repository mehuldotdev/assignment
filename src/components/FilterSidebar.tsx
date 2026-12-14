"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import {
  CATEGORIES,
  DEFAULT_FILTER_STATE,
  PRICE_MAX,
  PRICE_MIN,
} from "@/lib/filters";
import type { CategoryFilter, FilterState } from "@/types/product";

interface FilterSidebarProps {
  filters: FilterState;
  brands: readonly string[];
  categoryCounts: Record<CategoryFilter, number>;
  onCategoryChange: (category: CategoryFilter) => void;
  onPriceRangeChange: (minPrice: number, maxPrice: number) => void;
  onBrandChange: (brand: string) => void;
  onReset: () => void;
}

export function FilterSidebar({
  filters,
  brands,
  categoryCounts,
  onCategoryChange,
  onPriceRangeChange,
  onBrandChange,
  onReset,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.category !== DEFAULT_FILTER_STATE.category ||
    filters.brand !== DEFAULT_FILTER_STATE.brand ||
    filters.minPrice !== DEFAULT_FILTER_STATE.minPrice ||
    filters.maxPrice !== DEFAULT_FILTER_STATE.maxPrice ||
    filters.query !== "" ||
    filters.sort !== DEFAULT_FILTER_STATE.sort;

  const minPercent =
    ((filters.minPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const maxPercent =
    ((filters.maxPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  const handleMinSliderChange = (value: number) => {
    const clamped = Math.min(value, filters.maxPrice);
    onPriceRangeChange(clamped, filters.maxPrice);
  };

  const handleMaxSliderChange = (value: number) => {
    const clamped = Math.max(value, filters.minPrice);
    onPriceRangeChange(filters.minPrice, clamped);
  };

  const handleMaxInputChange = (raw: string) => {
    if (raw === "") {
      onPriceRangeChange(filters.minPrice, PRICE_MAX);
      return;
    }
    const numeric = Number(raw);
    if (Number.isNaN(numeric)) return;
    const clamped = Math.min(PRICE_MAX, Math.max(filters.minPrice, Math.round(numeric)));
    onPriceRangeChange(filters.minPrice, clamped);
  };

  return (
    <aside aria-label="Product filters" className="flex flex-col gap-5">
      {/* Primary Royal Blue Filters Card (matches assignment mockup) */}
      <div className="rounded-2xl bg-[#0753A4] p-6 text-white shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Filters</h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        {/* Category Filter */}
        <fieldset className="mb-6">
          <legend className="mb-3 text-sm font-semibold text-white/95">
            Category
          </legend>
          <div className="space-y-2.5">
            {CATEGORIES.map((category) => {
              const selected = filters.category === category;
              return (
                <label
                  key={category}
                  className="group flex cursor-pointer items-center justify-between rounded-lg py-0.5 text-sm transition-colors hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="category-filter"
                      value={category}
                      checked={selected}
                      onChange={() => onCategoryChange(category)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                        selected
                          ? "border-white bg-white/20 ring-2 ring-white/40"
                          : "border-white/55 bg-transparent group-hover:border-white"
                      }`}
                    >
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                    <span
                      className={
                        selected ? "font-semibold text-white" : "text-white/85"
                      }
                    >
                      {category}
                    </span>
                  </span>
                  <span className="text-xs text-white/70 tabular-nums">
                    {categoryCounts[category] ?? 0}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Price Range Slider */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-white/95">Price</span>
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-medium text-white tabular-nums">
              ${filters.minPrice} – ${filters.maxPrice}
            </span>
          </div>

          <div className="relative h-6 pt-2">
            {/* Base Track */}
            <div className="h-1 w-full rounded-full bg-white/30" />
            {/* Active Track Segment */}
            <div
              className="absolute top-2 h-1 rounded-full bg-white"
              style={{
                left: `${minPercent}%`,
                width: `${Math.max(0, maxPercent - minPercent)}%`,
              }}
            />
            {/* Min Range Thumb */}
            <input
              type="range"
              aria-label="Minimum price"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={5}
              value={filters.minPrice}
              onChange={(event) =>
                handleMinSliderChange(Number(event.target.value))
              }
              className="wb-range-input pointer-events-none absolute inset-0 h-6 w-full [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
            />
            {/* Max Range Thumb */}
            <input
              type="range"
              aria-label="Maximum price"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={5}
              value={filters.maxPrice}
              onChange={(event) =>
                handleMaxSliderChange(Number(event.target.value))
              }
              className="wb-range-input pointer-events-none absolute inset-0 h-6 w-full [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
            />
          </div>

          <div className="mt-1 flex items-center justify-between text-xs font-medium text-white/90 tabular-nums">
            <span>{PRICE_MIN}</span>
            <span>{PRICE_MAX}</span>
          </div>
        </div>
      </div>

      {/* Secondary White Card: Brand Filter + Exact Max Price Input */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <fieldset className="mb-5">
          <legend className="mb-3 text-base font-bold text-slate-900">
            Brand
          </legend>
          <div className="space-y-2">
            {["All", ...brands].map((brand) => {
              const selected = filters.brand === brand;
              return (
                <label
                  key={brand}
                  className="group flex cursor-pointer items-center gap-3 rounded-lg py-0.5 text-sm"
                >
                  <input
                    type="radio"
                    name="brand-filter"
                    value={brand}
                    checked={selected}
                    onChange={() => onBrandChange(brand)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                      selected
                        ? "border-[#0753A4] ring-2 ring-[#0753A4]/20"
                        : "border-slate-300 group-hover:border-[#0753A4]"
                    }`}
                  >
                    {selected && (
                      <span className="h-2 w-2 rounded-full bg-[#0753A4]" />
                    )}
                  </span>
                  <span
                    className={
                      selected
                        ? "font-semibold text-[#0753A4]"
                        : "text-slate-700 group-hover:text-slate-900"
                    }
                  >
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="max-price-input"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            Max Price
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
              $
            </span>
            <input
              id="max-price-input"
              type="number"
              min={filters.minPrice}
              max={PRICE_MAX}
              step={10}
              value={filters.maxPrice}
              onChange={(event) => handleMaxInputChange(event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-7 pr-3 text-sm font-medium text-slate-800 tabular-nums transition-colors focus:border-[#0753A4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0753A4]/20"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
