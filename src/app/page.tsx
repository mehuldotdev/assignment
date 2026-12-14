import React, { Suspense } from "react";
import { StorefrontClient } from "@/components/StorefrontClient";

function StorefrontSkeleton() {
  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <div className="h-[68px] w-full bg-[#0753A4]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <div className="h-96 animate-pulse rounded-2xl bg-[#0753A4]/20" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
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
