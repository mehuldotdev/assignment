import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import {
  buildFilterQueryString,
  DEFAULT_FILTER_STATE,
  filterAndSortProducts,
  parseFiltersFromSearchParams,
} from "./filters";

describe("URL filter parsing and serialization", () => {
  it("parses category, price range, search query, brand, and sort from URLSearchParams", () => {
    const params = new URLSearchParams(
      "category=electronics&price=50-500&q=watch&brand=PulseTech&sort=price-asc"
    );
    const parsed = parseFiltersFromSearchParams(params);
    expect(parsed).toEqual({
      category: "Electronics",
      minPrice: 50,
      maxPrice: 500,
      search: "watch",
      brand: "PulseTech",
      sort: "price-asc",
    });
  });

  it("serializes active filters into clean URL query string", () => {
    const qs = buildFilterQueryString({
      ...DEFAULT_FILTER_STATE,
      category: "Electronics",
      maxPrice: 500,
      search: "camera",
    });
    expect(qs).toBe("?category=electronics&price=0-500&q=camera");
  });

  it("returns empty string for default unfiltered state", () => {
    expect(buildFilterQueryString(DEFAULT_FILTER_STATE)).toBe("");
  });
});

describe("filterAndSortProducts", () => {
  it("filters by category and maxPrice", () => {
    const res = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      category: "Electronics",
      maxPrice: 300,
    });
    expect(res.length).toBeGreaterThan(0);
    expect(
      res.every((p) => p.category === "Electronics" && p.price <= 300)
    ).toBe(true);
  });

  it("filters by search string matching title/description/brand", () => {
    const res = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      search: "running",
    });
    expect(res.map((p) => p.id)).toContain("running-shoes");
  });

  it("returns empty array when no products match", () => {
    const res = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      search: "nonexistent-xyz-product",
    });
    expect(res).toEqual([]);
  });

  it("sorts by price ascending and descending", () => {
    const asc = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      sort: "price-asc",
    });
    const desc = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      sort: "price-desc",
    });
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[desc.length - 1].price);
  });
});
