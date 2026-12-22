"use client";

import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        add(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }}
      className="mt-8 w-full rounded-full bg-rose-600 py-3 font-semibold text-white transition hover:bg-rose-700 md:w-auto md:px-12"
    >
      {added ? "Added to cart ✓" : "Add to cart"}
    </button>
  );
}