# WhatBytes Storefront — Frontend Assignment

A modern, responsive e-commerce storefront built with **Next.js App Router (TypeScript)**, **Tailwind CSS**, and **lucide-react**, implementing URL-synced product discovery, dynamic product detail pages, persistent shopping cart management, and interactive quick-view/slide-over cart workflows.

> **Live Demo (Vercel):** _Add your Vercel deployment URL here after running `vercel --prod` or connecting your GitHub repo to Vercel._

---

## Core Requirements & Features

### 1. Product Listing (`/`)
- **Brand Header**: Royal-blue navigation bar with WhatBytes logo, keyboard-accessible search bar (`/` shortcut, live query sync), Cart button with live item-count badge, and interactive account menu.
- **Filter Sidebar**:
  - **Category Filter** (`All`, `Electronics`, `Clothing`, `Home`) with live catalog counts.
  - **Dual-Thumb Price Range Slider** (`$0 – $1000`) bidirectionally synced with the Max Price numeric input.
  - **Brand Filter** (`All` + catalog brands) and one-click filter reset.
  - Responsive mobile category pills and collapsible filter panel on smaller viewports.
- **URL-Synchronized Filtering & Sorting**:
  - Filter state syncs seamlessly with query parameters (e.g., `/?category=electronics&price=0-500&brand=sonicpulse&q=headphones&sort=price-asc`), making filtered views shareable and reload-safe.
  - Dismissible active filter chips and conditional empty state when no products match.
- **Responsive Product Grid**: 3 columns on desktop (`lg`), 2 columns on tablet (`sm`), and 1 column on mobile, featuring crisp studio product illustrations, star ratings, pricing, and quick **Add to Cart** actions.

### 2. Product Detail Page (`/product/[id]`)
- Dynamic Next.js App Router routes pre-rendered via `generateStaticParams` with dynamic SEO metadata and `notFound()` handling.
- Interactive multi-view image carousel with thumbnail selector and keyboard-accessible prev/next controls.
- Full product highlights, technical specifications grid, quantity selector, **Add to Cart** CTA, verified customer reviews, and related products.

### 3. Cart Experience (`/cart` & Slide-Over Cart Drawer)
- **Persistent Cart State**: Powered by React Context + reducer with `useSyncExternalStore` over `localStorage` (`whatbytes_cart_v1`), ensuring SSR/CSR hydration safety and cross-tab synchronization.
- **Slide-Over Cart Drawer**: Instant cart access from any route with free-shipping progress bar (`$150` threshold), inline quantity steppers, and item removal.
- **Dedicated `/cart` Page**: Full cart management with line subtotals, promo code support (`WHATBYTES10`), shipping & tax calculation, and order confirmation state.

### 4. Value-Add Engineering Craft
- **Product Quick-View Modal**: Inspect specs, ratings, and adjust quantity directly from the listing grid without losing scroll or filter context.
- **Automated Verification**: Unit and component test coverage with **Vitest** and **React Testing Library** covering URL filter parsing/serialization, cart persistence, and interactive UI flows.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, React 19)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`
- **Testing**: Vitest, React Testing Library, `jsdom`

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run unit & component tests
npm test

# Typecheck, lint, and build for production
npm run typecheck
npm run lint
npm run build
```

---

## Project Structure

```text
src/
├── app/
│   ├── cart/page.tsx           # Dedicated Cart route (/cart)
│   ├── product/[id]/page.tsx   # Dynamic Product Detail route (/product/[id])
│   ├── layout.tsx              # Root layout with CartProvider & global CartDrawer
│   ├── page.tsx                # Home listing route (/) with Suspense boundary
│   └── globals.css             # Theme tokens and custom range-slider styles
├── components/
│   ├── CartDrawer.tsx          # Slide-over cart drawer with shipping progress bar
│   ├── CartPageClient.tsx      # Full cart view with quantity controls & summary
│   ├── FilterSidebar.tsx       # Category, dual-range price slider, and brand filters
│   ├── Footer.tsx              # Storefront footer with quick filters & social links
│   ├── Header.tsx              # Top navigation with search, cart badge & profile menu
│   ├── ProductCard.tsx         # Product card with Quick View & Add to Cart
│   ├── ProductDetailClient.tsx # Product carousel, specs, reviews & related items
│   ├── QuickViewModal.tsx      # Accessible product preview modal
│   ├── StarRating.tsx          # Precision half-star rating component
│   └── StorefrontClient.tsx    # URL-synced listing controller & responsive grid
├── context/
│   └── CartContext.tsx         # Reducer-backed CartContext with localStorage sync
├── data/
│   └── products.ts             # 12-item catalog across Electronics, Clothing & Home
├── lib/
│   └── filters.ts              # URL query parsing, serialization & product filtering
└── types/
    └── product.ts              # Domain TypeScript interfaces
```
