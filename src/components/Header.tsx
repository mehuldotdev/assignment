"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  LayoutGrid,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CATEGORIES } from "@/lib/filters";
import { SpringPopBadge } from "./ui/MotionPrimitives";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItems, openDrawer, lastAddedProduct, dismissToast } = useCart();

  const [localQuery, setLocalQuery] = useState(searchQuery ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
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
        setMenuOpen(false);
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
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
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
      <div className="w-full border-b border-[#232327] bg-[#09090B] px-4 py-1.5 text-center text-white">
        <p className="text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase">
          FREE SHIPPING ON ALL ORDERS • 30-DAY MONEY-BACK GUARANTEE
        </p>
      </div>

      {/* LUXORA-inspired Dark Obsidian Navigation Bar */}
      <header
        ref={menuRef}
        className="w-full border-b border-[#27272A] bg-[#141417]/95 text-white backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: 21st.dev Menu Pill + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle category menu"
              className="inline-flex items-center gap-2 rounded-full py-1 pr-3 text-xs font-semibold text-white/90 transition-colors hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#09090B]">
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="hidden sm:inline">Menu</span>
            </button>

            <Link
              href="/"
              className="text-base font-bold tracking-[0.22em] text-white uppercase sm:text-lg"
            >
              WHATBYTES
            </Link>
          </div>

          {/* Center: Search bar */}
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
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A1A1AA]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="store-search"
                type="search"
                value={displayQuery}
                onChange={(event) => handleInputChange(event.target.value)}
                placeholder="Search for products..."
                className="h-10 w-full rounded-full border border-[#2A2A2E] bg-[#1C1C20] pl-10 pr-14 text-sm text-white placeholder:text-[#71717A] transition-colors focus:border-white/50 focus:bg-[#232327] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {displayQuery ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="absolute right-3 rounded-full p-1 text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 hidden rounded border border-[#2A2A2E] bg-[#141417] px-1.5 py-0.5 font-mono text-[10px] text-[#71717A] md:inline-block"
                >
                  /
                </kbd>
              )}
            </div>
          </form>

          {/* Right: Cart Bag Pill (with SpringPopBadge) & Profile Avatar */}
          <div className="order-2 flex items-center gap-2.5 sm:order-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full bg-[#FFFFFF] px-4 text-xs font-bold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#E4E4E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="relative">
                <ShoppingBag className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                {totalItems > 0 && (
                  <SpringPopBadge
                    value={totalItems}
                    data-testid="cart-badge"
                    className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#FFFFFF] bg-[#09090B] px-1 text-[10px] font-bold leading-none text-white tabular-nums"
                  />
                )}
              </span>
              <span>Cart</span>
            </button>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2E] bg-[#1C1C20] text-white transition-colors hover:border-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <User className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 origin-top-right rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-2 text-white shadow-2xl"
                >
                  <div className="border-b border-[#2A2A2E] px-3 py-2.5">
                    <p className="text-sm font-bold text-white">Alex Morgan</p>
                    <p className="text-xs text-[#A1A1AA]">
                      alex.morgan@whatbytes.dev
                    </p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/cart"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-white/10"
                    >
                      <span>Full Cart Page</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#09090B] tabular-nums">
                        {totalItems}
                      </span>
                    </Link>
                    <Link
                      href="/?category=electronics"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-medium tracking-wide text-[#A1A1AA] uppercase transition-colors hover:bg-white/10 hover:text-white"
                    >
                      Electronics
                    </Link>
                    <Link
                      href="/?sort=rating-desc"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-medium tracking-wide text-[#A1A1AA] uppercase transition-colors hover:bg-white/10 hover:text-white"
                    >
                      Top Rated Picks
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Slide-down Category Menu */}
        {menuOpen && (
          <div className="border-t border-[#27272A] bg-[#141417] px-4 py-3 sm:px-6 lg:px-8">
            <nav
              aria-label="Category menu"
              className="mx-auto flex max-w-7xl flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => (
                <Link
                  key={category}
                  href={
                    category === "All"
                      ? "/"
                      : `/?category=${category.toLowerCase()}`
                  }
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-[#2A2A2E] bg-[#1C1C20] px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-white/85 uppercase transition-colors hover:border-white hover:text-white"
                >
                  {category}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="ml-auto rounded-full bg-white px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-[#09090B] uppercase"
              >
                Cart ({totalItems})
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Non-intrusive Add-to-Cart Toast */}
      {lastAddedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#2A2A2E] bg-[#18181B] px-4 py-3 text-white shadow-2xl"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-white"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">
              {lastAddedProduct.title} added
            </p>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openDrawer();
              }}
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold tracking-wide text-white/80 uppercase underline-offset-2 hover:text-white hover:underline"
            >
              View Cart ({totalItems})
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
