"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const { totalItems, openDrawer, isHydrated } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [localSearch, setLocalSearch] = useState(
    searchQuery ?? searchParams.get("q") ?? ""
  );
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof searchQuery === "string") {
      setLocalSearch(searchQuery);
    }
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInput = (value: string) => {
    setLocalSearch(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange && pathname === "/") {
      onSearchChange(localSearch);
      return;
    }
    const trimmed = localSearch.trim();
    router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0758A8] text-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white shrink-0 hover:opacity-90 transition-opacity"
        >
          Logo
        </Link>

        {/* Center: Search bar */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 max-w-md relative"
          role="search"
        >
          <Search
            className="w-4 h-4 text-white/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => handleInput(e.target.value)}
            placeholder="Search for products..."
            aria-label="Search for products"
            className="w-full pl-10 pr-8 py-2 rounded-md bg-white/10 border border-white/35 text-sm text-white placeholder:text-white/75 focus:outline-none focus:bg-white/15 focus:border-white transition-colors"
          />
          {localSearch && (
            <button
              type="button"
              onClick={() => handleInput("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/75 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        {/* Right: Cart button with badge + Profile/Avatar */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart, ${isHydrated ? totalItems : 0} items`}
            className="relative bg-[#022B5E] hover:bg-[#011F45] text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              data-testid="cart-badge"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold bg-[#38BDF8] text-[#022B5E]"
            >
              {isHydrated ? totalItems : 0}
            </span>
          </button>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-white" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-lg bg-white text-slate-800 shadow-lg border border-slate-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">
                    Guest Shopper
                  </p>
                  <p className="text-xs text-slate-500">WhatBytes Storefront</p>
                </div>
                <Link
                  href="/"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm hover:bg-slate-50 transition-colors"
                >
                  Browse Products
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center justify-between px-4 py-2 text-sm hover:bg-slate-50 transition-colors"
                >
                  <span>Full Cart Page</span>
                  <span className="text-xs font-semibold text-[#0758A8]">
                    {isHydrated ? totalItems : 0}
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
