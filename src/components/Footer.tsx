"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

type InfoDialogTopic = "about" | "contact" | null;

export function Footer() {
  const [dialogTopic, setDialogTopic] = useState<InfoDialogTopic>(null);

  return (
    <footer className="mt-auto border-t border-[#E5E5E5] bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Column 1: Filters */}
          <div>
            <h3 className="mb-3 text-xs font-bold tracking-[0.18em] text-white uppercase">
              Filters
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=electronics"
                  className="transition-colors hover:text-white"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=clothing"
                  className="transition-colors hover:text-white"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=home"
                  className="transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: About Us */}
          <div>
            <h3 className="mb-3 text-xs font-bold tracking-[0.18em] text-white uppercase">
              About Us
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => setDialogTopic("about")}
                  className="transition-colors hover:text-white"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setDialogTopic("contact")}
                  className="transition-colors hover:text-white"
                >
                  Contact
                </button>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-white"
                >
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="mb-3 text-xs font-bold tracking-[0.18em] text-white uppercase">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow WhatBytes on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-white hover:bg-white hover:text-[#0A0A0A]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2Z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow WhatBytes on X (Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-white hover:bg-white hover:text-[#0A0A0A]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow WhatBytes on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-white hover:bg-white hover:text-[#0A0A0A]"
              >
                <svg
                  className="h-4 w-4 stroke-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <span>© 2026 WhatBytes. All rights reserved.</span>
          <span className="tracking-[0.14em] uppercase">
            Minimalist Tech • Apparel • Home
          </span>
        </div>
      </div>

      {/* Info Modal for About Us / Contact */}
      {dialogTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/60 p-4 backdrop-blur-xs"
          onClick={() => setDialogTopic(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 text-[#0A0A0A] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h4
                id="footer-dialog-title"
                className="text-base font-bold tracking-tight uppercase"
              >
                {dialogTopic === "about" ? "About WhatBytes Store" : "Contact Us"}
              </h4>
              <button
                type="button"
                onClick={() => setDialogTopic(null)}
                aria-label="Close dialog"
                className="rounded-full p-1.5 text-[#737373] hover:bg-[#F5F5F7] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {dialogTopic === "about" ? (
              <p className="text-sm leading-relaxed text-[#525252]">
                WhatBytes curates everyday technology, minimalist home essentials,
                and durable apparel with transparent pricing, fast shipping, and
                URL-shareable discovery.
              </p>
            ) : (
              <div className="space-y-2 text-sm text-[#525252]">
                <p>
                  Customer Support:{" "}
                  <span className="font-semibold text-[#0A0A0A]">
                    support@whatbytes.dev
                  </span>
                </p>
                <p>
                  Hours:{" "}
                  <span className="font-semibold text-[#0A0A0A]">
                    Mon–Fri, 9:00 AM – 6:00 PM IST
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
