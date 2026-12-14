import type {
  CategoryFilter,
  FilterState,
  Product,
  ProductCategory,
  SortOption,
} from "@/types/product";

export const PRICE_MIN = 0;
export const PRICE_MAX = 1000;

export const CATEGORIES: readonly CategoryFilter[] = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const DEFAULT_FILTER_STATE: FilterState = {
  category: "All",
  brand: "All",
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
  query: "",
  sort: "featured",
};

const CATEGORY_MAP: Record<string, ProductCategory> = {
  electronics: "Electronics",
  clothing: "Clothing",
  home: "Home",
};

const VALID_SORTS: ReadonlySet<SortOption> = new Set([
  "featured",
  "price-asc",
  "price-desc",
  "rating-desc",
]);

function clampPrice(value: number): number {
  if (!Number.isFinite(value)) return PRICE_MIN;
  return Math.min(PRICE_MAX, Math.max(PRICE_MIN, Math.round(value)));
}

export function parseCategoryParam(raw: string | null | undefined): CategoryFilter {
  if (!raw) return "All";
  return CATEGORY_MAP[raw.trim().toLowerCase()] ?? "All";
}

export function parsePriceParam(
  raw: string | null | undefined
): { minPrice: number; maxPrice: number } {
  if (!raw) {
    return { minPrice: PRICE_MIN, maxPrice: PRICE_MAX };
  }

  const parts = raw.split("-").map((part) => Number(part.trim()));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    const low = clampPrice(parts[0]);
    const high = clampPrice(parts[1]);
    return {
      minPrice: Math.min(low, high),
      maxPrice: Math.max(low, high),
    };
  }

  if (parts.length === 1 && !Number.isNaN(parts[0])) {
    return {
      minPrice: PRICE_MIN,
      maxPrice: clampPrice(parts[0]),
    };
  }

  return { minPrice: PRICE_MIN, maxPrice: PRICE_MAX };
}

export function parseSortParam(raw: string | null | undefined): SortOption {
  if (!raw) return "featured";
  const normalized = raw.trim().toLowerCase() as SortOption;
  return VALID_SORTS.has(normalized) ? normalized : "featured";
}

export function parseFilterParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  availableBrands: readonly string[] = []
): FilterState {
  const getParam = (key: string): string | undefined => {
    if (params instanceof URLSearchParams) {
      return params.get(key) ?? undefined;
    }
    const val = params[key];
    return Array.isArray(val) ? val[0] : val;
  };

  const category = parseCategoryParam(getParam("category"));
  const { minPrice, maxPrice } = parsePriceParam(getParam("price"));
  const query = getParam("q")?.trim() ?? "";
  const sort = parseSortParam(getParam("sort"));

  const rawBrand = getParam("brand")?.trim();
  let brand = "All";
  if (rawBrand && rawBrand.toLowerCase() !== "all") {
    if (availableBrands.length > 0) {
      const matched = availableBrands.find(
        (b) => b.toLowerCase() === rawBrand.toLowerCase()
      );
      brand = matched ?? "All";
    } else {
      brand = rawBrand;
    }
  }

  return {
    category,
    brand,
    minPrice,
    maxPrice,
    query,
    sort,
  };
}

export function buildFilterSearchParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.category !== "All") {
    params.set("category", filters.category.toLowerCase());
  }

  if (filters.minPrice !== PRICE_MIN || filters.maxPrice !== PRICE_MAX) {
    params.set("price", `${filters.minPrice}-${filters.maxPrice}`);
  }

  if (filters.brand && filters.brand !== "All") {
    params.set("brand", filters.brand.toLowerCase());
  }

  if (filters.query.trim()) {
    params.set("q", filters.query.trim());
  }

  if (filters.sort !== "featured") {
    params.set("sort", filters.sort);
  }

  return params;
}

export function filterAndSortProducts(
  products: readonly Product[],
  filters: FilterState
): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== "All" && product.category !== filters.category) {
      return false;
    }

    if (
      filters.brand !== "All" &&
      product.brand.toLowerCase() !== filters.brand.toLowerCase()
    ) {
      return false;
    }

    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = `${product.title} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  if (filters.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (filters.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (filters.sort === "rating-desc") {
    return [...filtered].sort(
      (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
    );
  }

  return filtered;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
