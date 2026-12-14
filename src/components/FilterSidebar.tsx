"use client";

import React from "react";
import { Check } from "lucide-react";
import {
  CATEGORIES,
  DEFAULT_FILTER_STATE,
  PRICE_MAX,
  PRICE_MIN,
} from "@/lib/filters";
import type { CategoryFilter, FilterState } from "@/types/product";
import { SpringAccordion } from "./ui/MotionPrimitives";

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
    const clamped = Math.min(
      PRICE_MAX,
      Math.max(filters.minPrice, Math.round(numeric))
    );
    onPriceRangeChange(filters.minPrice, clamped);
  };

  return (
    <aside aria-label="Product filters" className="flex flex-col gap-3.5">
      {/* LUXORA-style Breadcrumb Pill */}
      <div className="rounded-xl border border-[#2A2A2E] bg-[#1C1C20] px-4 py-2.5 text-xs text-[#A1A1AA]">
        <span>Home / Category / </span>
        <span className="font-semibold text-white">{filters.category}</span>
      </div>

      {/* Filter Header + Clear All */}
      <div className="flex items-center justify-between px-1 pt-1">
        <h2 className="text-sm font-semibold text-white">Filter</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-white/75 transition-colors hover:text-white"
          >
            Clear All
          </button>
        )}
      </div>

      {/* 21st.dev SpringAccordion 1: Category */}
      <SpringAccordion title="Category" defaultOpen>
        <fieldset>
          <legend className="sr-only">Category</legend>
          <div className="space-y-2.5">
            {CATEGORIES.map((category) => {
              const selected = filters.category === category;
              return (
                <label
                  key={category}
                  className="group flex cursor-pointer items-center justify-between py-0.5 text-sm"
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
                      className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition-all ${
                        selected
                          ? "border-white bg-white text-[#09090B]"
                          : "border-white/35 bg-transparent group-hover:border-white/70"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3 stroke-[2.8]" />}
                    </span>
                    <span
                      className={
                        selected
                          ? "font-semibold text-white"
                          : "text-[#A1A1AA] group-hover:text-white"
                      }
                    >
                      {category}
                    </span>
                  </span>
                  <span className="text-xs text-[#71717A] tabular-nums">
                    {categoryCounts[category] ?? 0}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </SpringAccordion>

      {/* 21st.dev SpringAccordion 2: Price Range */}
      <SpringAccordion
        title="Price"
        defaultOpen
        badge={`$${filters.minPrice}–$${filters.maxPrice}`}
      >
        <div>
          <div className="relative h-6 pt-2">
            <div className="h-1 w-full rounded-full bg-white/20" />
            <div
              className="absolute top-2 h-1 rounded-full bg-white"
              style={{
                left: `${minPercent}%`,
                width: `${Math.max(0, maxPercent - minPercent)}%`,
              }}
            />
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

          <div className="mt-1 mb-3 flex items-center justify-between text-xs text-[#A1A1AA] tabular-nums">
            <span>${PRICE_MIN}</span>
            <span>${PRICE_MAX}</span>
          </div>

          <label
            htmlFor="max-price-input"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase"
          >
            Max Price
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#71717A]">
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
              className="h-9 w-full rounded-lg border border-[#2A2A2E] bg-[#141417] pl-7 pr-3 text-sm font-semibold text-white tabular-nums focus:border-white/50 focus:outline-none"
            />
          </div>
        </div>
      </SpringAccordion>

      {/* 21st.dev SpringAccordion 3: Brand */}
      <SpringAccordion title="Brand" defaultOpen>
        <fieldset>
          <legend className="sr-only">Brand</legend>
          <div className="space-y-2">
            {["All", ...brands].map((brand) => {
              const selected = filters.brand === brand;
              return (
                <label
                  key={brand}
                  className="group flex cursor-pointer items-center gap-3 py-0.5 text-sm"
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
                    className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition-all ${
                      selected
                        ? "border-white bg-white text-[#09090B]"
                        : "border-white/35 bg-transparent group-hover:border-white/70"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3 stroke-[2.8]" />}
                  </span>
                  <span
                    className={
                      selected
                        ? "font-semibold text-white"
                        : "text-[#A1A1AA] group-hover:text-white"
                    }
                  >
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </SpringAccordion>
    </aside>
  );
}
