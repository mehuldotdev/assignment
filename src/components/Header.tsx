"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItems, openDrawer, lastAddedProduct, dismissToast } = useCart();

  const [localQuery, setLocalQuery] = useState(searchQuery ?? "");
  const [profileOpen, setProfileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const isControlled = onSearchChange !== undefined;
  const displayQuery = isControlled ? (searchQuery ?? "") : localQuery;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === "Escape") {
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleInputChange = (value: string) => {
    if (isControlled) {
      onSearchChange(value);
    } else {
      setLocalQuery(value);
    }
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (pathname !== "/") {
      const trimmed = displayQuery.trim();
      router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/");
    } else {
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    handleInputChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Solid Black Announcement Bar */}
      <div className="w-full bg-[#0A0A0A] px-4 py-1.5 text-center text-white">
        <p className="text-[10px] font-medium tracking-[0.2em] uppercase">
          FREE SHIPPING ON ALL ORDERS • 30-DAY MONEY-BACK GUARANTEE
        </p>
      </div>

      {/* Crisp White Editorial Header */}
      <header className="w-full border-b border-[#E5E5E5] bg-[#FFFFFF]/95 text-[#0A0A0A] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo on the left */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0A] text-white transition-transform duration-150 group-hover:scale-105">
              <ShoppingBag className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-[0.18em] text-[#0A0A0A] uppercase sm:text-xl">
              WHATBYTES
            </span>
          </Link>

          {/* Search bar in the center */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="order-3 w-full sm:order-2 sm:max-w-md sm:flex-1 md:max-w-lg"
          >
            <label htmlFor="store-search" className="sr-only">
              Search for products
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#737373]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="store-search"
                type="search"
                value={displayQuery}
                onChange={(event) => handleInputChange(event.target.value)}
                placeholder="Search for products..."
                className="h-10 w-full rounded-full border border-[#E5E5E5] bg-[#F5F5F7] pl-10 pr-14 text-sm text-[#0A0A0A] placeholder:text-[#737373] transition-colors focus:border-[#0A0A0A] focus:bg-[#FFFFFF] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {displayQuery ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="absolute right-3 rounded-full p-1 text-[#525252] transition-colors hover:bg-[#E5E5E5] hover:text-[#0A0A0A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 hidden rounded border border-[#E5E5E5] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] text-[#737373] md:inline-block"
                >
                  /
                </kbd>
              )}
            </div>
          </form>

          {/* Bag/Cart button (with badge) & Profile avatar on the right */}
          <div className="order-2 flex items-center gap-2.5 sm:order-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full bg-[#0A0A0A] px-4 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#262626] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
            >
              <span className="relative">
                <ShoppingBag className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                {totalItems > 0 && (
                  <span
                    data-testid="cart-badge"
                    className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#FFFFFF] px-1 text-[10px] font-bold leading-none text-[#0A0A0A] tabular-nums"
                  >
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </span>
              <span>Bag</span>
            </button>

            {/* Profile / Avatar */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F5F5F7] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
              >
                <User className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 origin-top-right rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-2 text-[#0A0A0A] shadow-xl"
                >
                  <div className="border-b border-[#E5E5E5] px-3 py-2.5">
                    <p className="text-sm font-bold text-[#0A0A0A]">
                      Alex Morgan
                    </p>
                    <p className="text-xs text-[#737373]">
                      alex.morgan@whatbytes.dev
                    </p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/cart"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold tracking-wide text-[#0A0A0A] uppercase transition-colors hover:bg-[#F5F5F7]"
                    >
                      <span>Full Cart Page</span>
                      <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                        {totalItems}
                      </span>
                    </Link>
                    <Link
                      href="/?category=electronics"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-medium tracking-wide text-[#525252] uppercase transition-colors hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
                    >
                      Electronics
                    </Link>
                    <Link
                      href="/?sort=rating-desc"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-medium tracking-wide text-[#525252] uppercase transition-colors hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
                    >
                      Top Rated Picks
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Non-intrusive Add-to-Cart Toast */}
      {lastAddedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-[#0A0A0A] shadow-2xl"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[#0A0A0A]"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-[#0A0A0A]">
              {lastAddedProduct.title} added
            </p>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openDrawer();
              }}
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold tracking-wide text-[#0A0A0A] uppercase underline-offset-2 hover:underline"
            >
              View Bag ({totalItems})
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-[#737373] hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
