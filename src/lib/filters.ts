import {
  CategoryFilter,
  Product,
  ProductCategory,
  SortOption,
} from "@/types/product";
import { MAX_PRICE } from "@/data/products";

export interface FilterState {
  category: CategoryFilter;
  minPrice: number;
  maxPrice: number;
  search: string;
  brand: string;
  sort: SortOption;
}

export const DEFAULT_FILTER_STATE: FilterState = {
  category: "All",
  minPrice: 0,
  maxPrice: MAX_PRICE,
  search: "",
  brand: "All",
  sort: "featured",
};

const CATEGORY_MAP: Record<string, CategoryFilter> = {
  all: "All",
  electronics: "Electronics",
  clothing: "Clothing",
  home: "Home",
};

const VALID_SORTS: SortOption[] = [
  "featured",
  "price-asc",
  "price-desc",
  "rating-desc",
];

export function normalizeCategory(raw: string | null | undefined): CategoryFilter {
  if (!raw) return "All";
  return CATEGORY_MAP[raw.trim().toLowerCase()] ?? "All";
}

export function parsePriceRange(
  raw: string | null | undefined
): { minPrice: number; maxPrice: number } {
  if (!raw) return { minPrice: 0, maxPrice: MAX_PRICE };
  const parts = raw.split("-");
  if (parts.length === 2) {
    const min = Number(parts[0]);
    const max = Number(parts[1]);
    if (
      Number.isFinite(min) &&
      Number.isFinite(max) &&
      min >= 0 &&
      max >= min
    ) {
      return {
        minPrice: Math.max(0, Math.min(min, MAX_PRICE)),
        maxPrice: Math.max(0, Math.min(max, MAX_PRICE)),
      };
    }
  }
  const single = Number(raw);
  if (Number.isFinite(single) && single >= 0) {
    return {
      minPrice: 0,
      maxPrice: Math.min(single, MAX_PRICE),
    };
  }
  return { minPrice: 0, maxPrice: MAX_PRICE };
}

export function parseFiltersFromSearchParams(
  params: URLSearchParams
): FilterState {
  const category = normalizeCategory(params.get("category"));
  const { minPrice, maxPrice } = parsePriceRange(params.get("price"));
  const search = params.get("q") ?? "";
  const brand = params.get("brand") || "All";
  const rawSort = params.get("sort") as SortOption | null;
  const sort = rawSort && VALID_SORTS.includes(rawSort) ? rawSort : "featured";

  return {
    category,
    minPrice,
    maxPrice,
    search,
    brand,
    sort,
  };
}

export function buildFilterQueryString(state: FilterState): string {
  const params = new URLSearchParams();

  if (state.category !== "All") {
    params.set("category", state.category.toLowerCase());
  }
  if (state.minPrice > 0 || state.maxPrice < MAX_PRICE) {
    params.set("price", `${state.minPrice}-${state.maxPrice}`);
  }
  if (state.search.trim()) {
    params.set("q", state.search.trim());
  }
  if (state.brand !== "All") {
    params.set("brand", state.brand);
  }
  if (state.sort !== "featured") {
    params.set("sort", state.sort);
  }

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function filterAndSortProducts(
  products: Product[],
  state: FilterState
): Product[] {
  const query = state.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (
      state.category !== "All" &&
      product.category !== (state.category as ProductCategory)
    ) {
      return false;
    }

    if (product.price < state.minPrice || product.price > state.maxPrice) {
      return false;
    }

    if (state.brand !== "All" && product.brand !== state.brand) {
      return false;
    }

    if (query) {
      const haystack = `${product.title} ${product.description} ${product.category} ${product.brand}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  if (state.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (state.sort === "rating-desc") {
    return [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}
