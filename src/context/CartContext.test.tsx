import React from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import {
  CART_STORAGE_KEY,
  CartProvider,
  resetCartStoreForTest,
  useCart,
} from "./CartContext";
import { PRODUCTS } from "@/data/products";

function CartHarness() {
  const { items, totalItems, subtotal, addToCart, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="subtotal">{subtotal}</span>
      <span data-testid="line-count">{items.length}</span>
      <button onClick={() => addToCart(PRODUCTS[0], 1)}>Add Shoe</button>
      <button onClick={() => addToCart(PRODUCTS[1], 2)}>Add Headphones</button>
      <button onClick={() => updateQuantity(PRODUCTS[0].id, 3)}>
        Set Shoe 3
      </button>
      <button onClick={() => removeFromCart(PRODUCTS[0].id)}>
        Remove Shoe
      </button>
      <button onClick={() => clearCart()}>Clear</button>
    </div>
  );
}

describe("CartContext with localStorage persistence", () => {
  beforeEach(() => {
    resetCartStoreForTest();
  });

  it("adds items, aggregates quantities, persists to localStorage, and updates/removes", async () => {
    const user = userEvent.setup();
    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>
    );

    expect(screen.getByTestId("total-items")).toHaveTextContent("0");

    await user.click(screen.getByText("Add Shoe"));
    await user.click(screen.getByText("Add Headphones"));

    expect(screen.getByTestId("total-items")).toHaveTextContent("3");
    expect(screen.getByTestId("subtotal")).toHaveTextContent(
      String(PRODUCTS[0].price + PRODUCTS[1].price * 2)
    );

    const persisted = JSON.parse(
      window.localStorage.getItem(CART_STORAGE_KEY) ?? "[]"
    );
    expect(persisted).toHaveLength(2);

    await user.click(screen.getByText("Set Shoe 3"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("5");

    await user.click(screen.getByText("Remove Shoe"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("2");
    expect(screen.getByTestId("line-count")).toHaveTextContent("1");

    await user.click(screen.getByText("Clear"));
    expect(screen.getByTestId("total-items")).toHaveTextContent("0");
  });

  it("hydrates existing cart items from localStorage on mount", () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([{ product: PRODUCTS[0], quantity: 4 }])
    );
    // Trigger storage event or render fresh
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", { key: CART_STORAGE_KEY })
      );
    });

    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>
    );

    expect(screen.getByTestId("total-items")).toHaveTextContent("4");
    expect(screen.getByTestId("subtotal")).toHaveTextContent(
      String(PRODUCTS[0].price * 4)
    );
  });
});
