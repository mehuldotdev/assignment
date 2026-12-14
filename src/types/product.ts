export type ProductCategory = "Electronics" | "Clothing" | "Home";
export type CategoryFilter = "All" | ProductCategory;
export type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

export type ProductIconName =
  | "Footprints"
  | "Headphones"
  | "Backpack"
  | "Watch"
  | "Glasses"
  | "Camera"
  | "Shirt"
  | "Smartphone"
  | "LampDesk"
  | "Coffee";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: ProductCategory;
  brand: string;
  description: string;
  icon: ProductIconName;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  featured?: boolean;
  inStock: boolean;
  specs: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
