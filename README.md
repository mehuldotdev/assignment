# WhatBytes Storefront — Frontend Assignment

A responsive, Next.js App Router e-commerce storefront built with TypeScript, Tailwind CSS, and `lucide-react`, matching the WhatBytes assignment specification and reference UI.

## Live Demo

- **Live Deployment (Vercel):** _Add your Vercel URL here after running `vercel --prod` or connecting this repo to Vercel_

## Features Implemented

### 1. Home Page (`/`) — Product Listing
- **Header:** Brand logo, live search bar with clear button, Cart button with live item-count badge (opens Slide-Over Cart Drawer), and Profile menu.
- **Filter Sidebar:**
  - Category radio filter (`All`, `Electronics`, `Clothing`, `Home`)
  - Price range slider (`$0` – `$1000`) synced with numeric max-price input
  - Brand selector & Reset Filters action
- **Product Grid:** Responsive grid (`3` columns desktop, `2` tablet, `1` mobile) with product image, title, star rating, price, quick `Add to Cart` button, and a featured 2-column highlight card for the flagship Smartphone.
- **URL-Synced Filters:** All filters and search queries sync with URL query parameters (e.g. `/?category=electronics&price=0-500&q=watch`) for shareable links and browser back/forward navigation.
- **Sort & Active Filter Chips:** Sort by Featured, Price (Low → High / High → Low), or Top Rated, with one-click removable filter chips and an empty-state reset view.

### 2. Product Detail Page (`/product/[id]`)
- Dynamic routing with static param generation.
- Image gallery with thumbnail selector and prev/next carousel controls.
- Full product specs, category breadcrumb link, quantity selector, `Add to Cart` CTA, verified customer reviews, and related products.

### 3. Cart Page (`/cart`) & Slide-Over Cart Drawer
- Global `CartContext` with `localStorage` persistence (`whatbytes_cart_v1`).
- Slide-over Cart Drawer accessible from any page with free-shipping progress and quick quantity controls.
- Dedicated `/cart` page with item list, quantity steppers, item removal, subtotal/shipping/tax breakdown, and demo order confirmation.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`
- **Testing:** Vitest + React Testing Library

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm test        # Run Vitest unit & context tests
npm run lint    # Run ESLint
npm run build   # Run production Next.js build
```
