import { Suspense } from "react";
import { StorefrontClient } from "@/components/StorefrontClient";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center text-sm text-slate-500">
          Loading products...
        </div>
      }
    >
      <StorefrontClient />
    </Suspense>
  );
}
