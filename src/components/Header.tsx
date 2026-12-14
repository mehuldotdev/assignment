"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
  CheckCircle2,
  ArrowRight,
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
    <header className="sticky top-0 z-40 w-full bg-[#0753A4] text-white shadow-md shadow-[#022B5E]/15">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo on the left */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25 transition-transform duration-150 group-hover:scale-105">
            <ShoppingBag className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            WhatBytes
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
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-white/75"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="store-search"
              type="search"
              value={displayQuery}
              onChange={(event) => handleInputChange(event.target.value)}
              placeholder="Search for products..."
              className="h-10 w-full rounded-lg border border-white/35 bg-white/10 pl-10 pr-16 text-sm text-white placeholder:text-white/75 transition-colors focus:border-white focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/40 [&::-webkit-search-cancel-button]:hidden"
            />
            {displayQuery ? (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="absolute right-2.5 rounded p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3 hidden rounded border border-white/25 bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white/75 md:inline-block"
              >
                /
              </kbd>
            )}
          </div>
        </form>

        {/* Cart icon (with badge) & Profile avatar on the right */}
        <div className="order-2 flex items-center gap-2.5 sm:order-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="relative inline-flex h-10 items-center gap-2 rounded-lg bg-[#033A76] px-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-[#022B5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="relative">
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              {totalItems > 0 && (
                <span
                  data-testid="cart-badge"
                  className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold leading-none text-slate-950 tabular-nums"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </span>
            <span>Cart</span>
          </button>

          {/* Profile / Avatar */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              aria-label="Account menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#033A76] text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#022B5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 origin-top-right rounded-xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl"
              >
                <div className="border-b border-slate-100 px-3 py-2.5">
                  <p className="text-sm font-semibold text-slate-900">
                    Alex Morgan
                  </p>
                  <p className="text-xs text-slate-500">
                    alex.morgan@whatbytes.dev
                  </p>
                </div>
                <div className="py-1">
                  <Link
                    href="/cart"
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0753A4]"
                  >
                    <span>Full Cart Page</span>
                    <span className="rounded-full bg-[#0753A4]/10 px-2 py-0.5 text-xs font-semibold text-[#0753A4] tabular-nums">
                      {totalItems}
                    </span>
                  </Link>
                  <Link
                    href="/?category=electronics"
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0753A4]"
                  >
                    Electronics Collection
                  </Link>
                  <Link
                    href="/?sort=rating-desc"
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0753A4]"
                  >
                    Top Rated Picks
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live non-intrusive toast when user adds an item via quick Add to Cart */}
      {lastAddedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-xl"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {lastAddedProduct.title} added
            </p>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openDrawer();
              }}
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0753A4] hover:underline"
            >
              View Cart ({totalItems})
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
