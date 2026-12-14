import React from "react";
import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CartProvider, useCart } from "./CartContext";
import { PRODUCTS } from "@/data/products";

function CartHarness() {
  const { items, totalItems, subtotal, addToCart, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const sample = PRODUCTS[0];

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="subtotal">{subtotal}</span>
      <span data-testid="item-count">{items.length}</span>
      <button onClick={() => addToCart(sample, 2)}>Add Two</button>
      <button onClick={() => updateQuantity(sample.id, 5)}>Set Five</button>
      <button onClick={() => removeFromCart(sample.id)}>Remove</button>
      <button onClick={() => clearCart()}>Clear</button>
    </div>
  );
}

describe("CartContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds items, updates quantity, removes items, and persists to localStorage", () => {
    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>
    );

    expect(screen.getByTestId("total-items").textContent).toBe("0");

    act(() => {
      screen.getByText("Add Two").click();
    });
    expect(screen.getByTestId("total-items").textContent).toBe("2");
    expect(screen.getByTestId("subtotal").textContent).toBe(
      String(PRODUCTS[0].price * 2)
    );

    const stored = JSON.parse(
      window.localStorage.getItem("whatbytes_cart_v1") || "[]"
    );
    expect(stored).toHaveLength(1);
    expect(stored[0].quantity).toBe(2);

    act(() => {
      screen.getByText("Set Five").click();
    });
    expect(screen.getByTestId("total-items").textContent).toBe("5");

    act(() => {
      screen.getByText("Remove").click();
    });
    expect(screen.getByTestId("total-items").textContent).toBe("0");
    expect(screen.getByTestId("item-count").textContent).toBe("0");
  });
});
