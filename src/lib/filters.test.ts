import { describe, expect, it } from "vitest";
import { BRANDS, PRODUCTS } from "@/data/products";
import {
  buildFilterSearchParams,
  DEFAULT_FILTER_STATE,
  filterAndSortProducts,
  parseFilterParams,
  PRICE_MAX,
  PRICE_MIN,
} from "./filters";

describe("URL filter parsing and serialization", () => {
  it("parses category, price range, brand, search query, and sort case-insensitively", () => {
    const params = new URLSearchParams(
      "category=electronics&price=100-500&brand=sonicpulse&q=headphones&sort=price-asc"
    );
    const parsed = parseFilterParams(params, BRANDS);

    expect(parsed).toEqual({
      category: "Electronics",
      minPrice: 100,
      maxPrice: 500,
      brand: "SonicPulse",
      query: "headphones",
      sort: "price-asc",
    });
  });

  it("clamps out-of-bounds or reversed price ranges safely", () => {
    const params = new URLSearchParams("price=800-150");
    const parsed = parseFilterParams(params, BRANDS);

    expect(parsed.minPrice).toBe(150);
    expect(parsed.maxPrice).toBe(800);

    const overflow = parseFilterParams(
      new URLSearchParams("price=-50-9999"),
      BRANDS
    );
    expect(overflow.minPrice).toBe(PRICE_MIN);
    expect(overflow.maxPrice).toBe(PRICE_MAX);
  });

  it("falls back to default values for invalid category or sort params", () => {
    const params = new URLSearchParams("category=unknown&sort=bogus&brand=nope");
    const parsed = parseFilterParams(params, BRANDS);

    expect(parsed).toEqual(DEFAULT_FILTER_STATE);
  });

  it("omits default filter values when serializing URLSearchParams", () => {
    const serialized = buildFilterSearchParams(DEFAULT_FILTER_STATE);
    expect(serialized.toString()).toBe("");

    const custom = buildFilterSearchParams({
      category: "Electronics",
      brand: "All",
      minPrice: 0,
      maxPrice: 500,
      query: "watch",
      sort: "rating-desc",
    });
    expect(custom.toString()).toBe(
      "category=electronics&price=0-500&q=watch&sort=rating-desc"
    );
  });
});

describe("filterAndSortProducts", () => {
  it("filters by category, price range, and search string matching", () => {
    const results = filterAndSortProducts(PRODUCTS, {
      category: "Electronics",
      brand: "All",
      minPrice: 100,
      maxPrice: 300,
      query: "watch",
      sort: "featured",
    });

    expect(results.map((p) => p.id)).toEqual(["smartwatch"]);
  });

  it("returns empty array when no products match", () => {
    const results = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      query: "nonexistent-quantum-gadget",
    });
    expect(results).toHaveLength(0);
  });

  it("sorts by price ascending and descending accurately", () => {
    const asc = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      sort: "price-asc",
    });
    for (let i = 1; i < asc.length; i += 1) {
      expect(asc[i].price).toBeGreaterThanOrEqual(asc[i - 1].price);
    }

    const desc = filterAndSortProducts(PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      sort: "price-desc",
    });
    for (let i = 1; i < desc.length; i += 1) {
      expect(desc[i].price).toBeLessThanOrEqual(desc[i - 1].price);
    }
  });
});
