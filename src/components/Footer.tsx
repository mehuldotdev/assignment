"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

type InfoDialogTopic = "about" | "contact" | null;

export function Footer() {
  const [dialogTopic, setDialogTopic] = useState<InfoDialogTopic>(null);

  return (
    <footer className="mt-auto bg-[#022B5E] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Column 1: Filters */}
          <div>
            <h3 className="mb-3 text-base font-bold tracking-tight text-white">
              Filters
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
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
            <h3 className="mb-3 text-base font-bold tracking-tight text-white">
              About Us
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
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
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="mb-3 text-base font-bold tracking-tight text-white">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow WhatBytes on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0753A4] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#0B66C3]"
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
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0753A4] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#0B66C3]"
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
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0753A4] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#0B66C3]"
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

        <div className="mt-8 border-t border-white/15 pt-6 text-xs text-white/75">
          © 2026 WhatBytes. All rights reserved.
        </div>
      </div>

      {/* Info Modal for About Us / Contact */}
      {dialogTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setDialogTopic(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 id="footer-dialog-title" className="text-lg font-bold">
                {dialogTopic === "about" ? "About WhatBytes Store" : "Contact Us"}
              </h4>
              <button
                type="button"
                onClick={() => setDialogTopic(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {dialogTopic === "about" ? (
              <p className="text-sm leading-relaxed text-slate-600">
                WhatBytes curates everyday technology, minimalist home essentials,
                and durable apparel with transparent pricing, fast shipping, and
                URL-shareable discovery.
              </p>
            ) : (
              <div className="space-y-2 text-sm text-slate-600">
                <p>
                  Customer Support:{" "}
                  <span className="font-semibold text-slate-900">
                    support@whatbytes.dev
                  </span>
                </p>
                <p>
                  Hours:{" "}
                  <span className="font-semibold text-slate-900">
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
