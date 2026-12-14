import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "WhatBytes Store | Modern Tech & Lifestyle",
  description:
    "Discover curated electronics, apparel, and home essentials at WhatBytes Store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen bg-[#F5F7FA] text-[#0F172A]">
        <CartProvider>
          <Suspense fallback={null}>{children}</Suspense>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
