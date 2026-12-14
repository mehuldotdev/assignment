export type ProductCategory = "Electronics" | "Clothing" | "Home";

export type CategoryFilter = "All" | ProductCategory;

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface ProductGalleryImage {
  src: string;
  label: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  image: string;
  gallery: ProductGalleryImage[];
  inStock: boolean;
  badge?: string;
  reviews: ProductReview[];
}

export interface FilterState {
  category: CategoryFilter;
  brand: string;
  minPrice: number;
  maxPrice: number;
  query: string;
  sort: SortOption;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
