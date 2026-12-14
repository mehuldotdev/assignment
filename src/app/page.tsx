import React, { Suspense } from "react";
import { StorefrontClient } from "@/components/StorefrontClient";

function StorefrontSkeleton() {
  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <div className="h-7 w-full bg-[#0A0A0A]" />
      <div className="h-16 w-full border-b border-[#E5E5E5] bg-[#FFFFFF]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <div className="h-96 animate-pulse rounded-2xl bg-[#0A0A0A]/10" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl border border-[#E5E5E5] bg-[#F5F5F7]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<StorefrontSkeleton />}>
      <StorefrontClient />
    </Suspense>
  );
}
