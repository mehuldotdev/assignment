import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { CartProvider, resetCartStoreForTest } from "@/context/CartContext";
import { getRelatedProducts, PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "./ProductDetailClient";

describe("ProductDetailClient monochrome CRO redesign", () => {
  const flagship = PRODUCTS.find((p) => p.id === "smartphone") ?? PRODUCTS[0];
  const related = getRelatedProducts(flagship, 3);

  beforeEach(() => {
    resetCartStoreForTest();
  });

  it("renders announcement bar, Subscribe & Save selected by default, trust strip, and Bundle & Save", () => {
    render(
      <CartProvider>
        <ProductDetailClient product={flagship} relatedProducts={related} />
      </CartProvider>
    );

    expect(screen.getByText(/FREE SHIPPING ON ALL ORDERS/i)).toBeInTheDocument();
    expect(screen.getByText(/MOST POPULAR/i)).toBeInTheDocument();
    expect(
      screen.getByText("30-DAY MONEY-BACK GUARANTEE")
    ).toBeInTheDocument();

    const subscribeRadio = screen.getByRole("radio", {
      name: /Subscribe & Save/i,
    });
    expect(subscribeRadio).toBeChecked();

    // Flagship is $699 -> 15% off Subscribe & Save is $594.15 vs $799 original (26% off)
    expect(screen.getByTestId("pdp-active-price")).toHaveTextContent("$594.15");
    expect(screen.getByTestId("pdp-save-badge")).toHaveTextContent("SAVE 26%");
    expect(screen.getByTestId("bundle-add-cta")).toBeInTheDocument();
  });

  it("switches pricing between Subscribe & Save and One-Time Purchase and adds items to cart", async () => {
    const user = userEvent.setup();
    render(
      <CartProvider>
        <ProductDetailClient product={flagship} relatedProducts={related} />
      </CartProvider>
    );

    const oneTimeRadio = screen.getByRole("radio", {
      name: /One-Time Purchase/i,
    });
    await user.click(oneTimeRadio);
    expect(oneTimeRadio).toBeChecked();
    expect(screen.getByTestId("pdp-active-price")).toHaveTextContent("$699");

    await user.click(screen.getByTestId("pdp-primary-cta"));
    expect(screen.getByTestId("pdp-bag-badge")).toHaveTextContent("1");

    await user.click(screen.getByTestId("bundle-add-cta"));
    expect(screen.getByTestId("pdp-bag-badge")).toHaveTextContent("2");
  });
});
