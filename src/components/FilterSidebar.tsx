"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { BRANDS, CATEGORIES, MAX_PRICE } from "@/data/products";
import { CategoryFilter } from "@/types/product";

interface FilterSidebarProps {
  category: CategoryFilter;
  maxPrice: number;
  brand: string;
  onCategoryChange: (category: CategoryFilter) => void;
  onMaxPriceChange: (price: number) => void;
  onBrandChange: (brand: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function FilterSidebar({
  category,
  maxPrice,
  brand,
  onCategoryChange,
  onMaxPriceChange,
  onBrandChange,
  onReset,
  hasActiveFilters,
}: FilterSidebarProps) {
  return (
    <aside className="w-full lg:w-[235px] shrink-0 space-y-5" aria-label="Product filters">
      {/* Primary Blue Filter Card (matching sample UI) */}
      <div className="bg-[#0758A8] text-white rounded-xl p-5 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Filters</h2>

        {/* Category Filter */}
        <fieldset>
          <legend className="text-sm font-semibold mb-2.5 text-white/95">
            Category
          </legend>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <label
                  key={cat}
                  className="flex items-center gap-2.5 cursor-pointer text-sm select-none group"
                >
                  <input
                    type="radio"
                    name="category-primary"
                    value={cat}
                    checked={selected}
                    onChange={() => onCategoryChange(cat)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      selected
                        ? "border-white bg-transparent"
                        : "border-white/55 group-hover:border-white/90"
                    }`}
                  >
                    {selected && (
                      <span className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </span>
                  <span
                    className={
                      selected
                        ? "font-semibold text-white"
                        : "text-white/85 group-hover:text-white"
                    }
                  >
                    {cat}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Price Range Slider */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="price-range-slider"
              className="text-sm font-semibold text-white/95"
            >
              Price
            </label>
            <span className="text-xs font-medium text-white/90">
              Up to ${maxPrice}
            </span>
          </div>
          <input
            id="price-range-slider"
            type="range"
            min={0}
            max={MAX_PRICE}
            step={10}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            aria-label="Maximum price"
            className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-white"
          />
          <div className="flex justify-between text-xs text-white/85 mt-1.5 font-medium">
            <span>0</span>
            <span>{MAX_PRICE}</span>
          </div>
        </div>
      </div>

      {/* Secondary White Filter Card (Brand + Exact Max Price input) */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 text-slate-800">
        <div className="mb-5">
          <label
            htmlFor="brand-filter-select"
            className="block text-base font-bold text-slate-900 mb-2.5"
          >
            Brand
          </label>
          <select
            id="brand-filter-select"
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0758A8]/30 focus:border-[#0758A8]"
          >
            <option value="All">All Brands</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="max-price-input"
            className="block text-base font-bold text-slate-900 mb-2"
          >
            Max Price ($)
          </label>
          <input
            id="max-price-input"
            type="number"
            min={0}
            max={MAX_PRICE}
            value={maxPrice}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (Number.isFinite(val)) {
                onMaxPriceChange(Math.max(0, Math.min(MAX_PRICE, val)));
              }
            }}
            className="w-full px-3 py-2 rounded-md border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0758A8]/30 focus:border-[#0758A8]"
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-md border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#0758A8] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>
    </aside>
  );
}
