import React from "react";
import type { Metadata } from "next";
import { CartPageClient } from "@/components/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your items, adjust quantities, and check out.",
};

export default function CartPage() {
  return <CartPageClient />;
}
