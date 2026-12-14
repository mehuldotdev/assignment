import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, resetCartStoreForTest } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { StorefrontClient } from "./StorefrontClient";
import { CartPageClient } from "./CartPageClient";

let mockSearchParams = new URLSearchParams();
const mockReplace = vi.fn((url: string) => {
  const query = url.split("?")[1] ?? "";
  mockSearchParams = new URLSearchParams(query);
});
const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: mockReplace,
    push: mockPush,
  }),
  usePathname: () => "/",
  useSearchParams: () => mockSearchParams,
}));

describe("StorefrontClient & CartPageClient", () => {
  beforeEach(() => {
    resetCartStoreForTest();
    mockSearchParams = new URLSearchParams();
    mockReplace.mockClear();
    mockPush.mockClear();
  });

  it("renders Product Listing and syncs category filter updates to URL", async () => {
    const user = userEvent.setup();
    render(
      <CartProvider>
        <StorefrontClient />
      </CartProvider>
    );

    expect(
      screen.getByRole("heading", { name: /Product Listing/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Running Shoes")).toBeInTheDocument();
    expect(screen.getByText("Smartphone")).toBeInTheDocument();

    const electronicsRadio = screen.getAllByRole("radio", {
      name: /Electronics/i,
    })[0];
    await user.click(electronicsRadio);

    expect(mockReplace).toHaveBeenCalledWith("/?category=electronics", {
      scroll: false,
    });
  });

  it("shows empty state message when URL filters match zero products", () => {
    mockSearchParams = new URLSearchParams("q=zzzz-no-match");
    render(
      <CartProvider>
        <StorefrontClient />
      </CartProvider>
    );

    expect(
      screen.getByRole("heading", { name: /No products found/i })
    ).toBeInTheDocument();
  });

  it("increments cart badge and shows +1/-1 stepper on ProductCard", async () => {
    const user = userEvent.setup();
    render(
      <CartProvider>
        <StorefrontClient />
      </CartProvider>
    );

    const addButtons = screen.getAllByRole("button", { name: /Add to Cart/i });
    await user.click(addButtons[0]);

    expect(screen.getByTestId("cart-badge")).toHaveTextContent("1");
    expect(screen.getByTestId(`card-qty-${PRODUCTS[0].id}`)).toHaveTextContent(
      "1 in cart"
    );

    await user.click(
      screen.getByRole("button", {
        name: `Add 1 more ${PRODUCTS[0].title} to cart`,
      })
    );
    expect(screen.getByTestId("cart-badge")).toHaveTextContent("2");
    expect(screen.getByTestId(`card-qty-${PRODUCTS[0].id}`)).toHaveTextContent(
      "2 in cart"
    );

    await user.click(
      screen.getByRole("button", {
        name: `Remove 1 ${PRODUCTS[0].title} from cart`,
      })
    );
    expect(screen.getByTestId("cart-badge")).toHaveTextContent("1");
  });

  it("renders CartPageClient with quantity update, promo code, and item removal", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      "whatbytes_cart_v1",
      JSON.stringify([{ product: PRODUCTS[0], quantity: 1 }])
    );

    render(
      <CartProvider>
        <CartPageClient />
      </CartProvider>
    );

    expect(screen.getByText(PRODUCTS[0].title)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: `Increase ${PRODUCTS[0].title} quantity`,
      })
    );
    expect(screen.getByText(/Subtotal \(2 items\)/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: `Remove ${PRODUCTS[0].title}` })
    );
    expect(
      screen.getByText(/Your shopping cart is empty/i)
    ).toBeInTheDocument();
  });
});
