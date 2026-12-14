import { Suspense } from "react";
import { CartPageClient } from "@/components/CartPageClient";

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center text-sm text-slate-500">
          Loading cart...
        </div>
      }
    >
      <CartPageClient />
    </Suspense>
  );
}
