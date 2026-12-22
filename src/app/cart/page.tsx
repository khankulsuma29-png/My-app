"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-neutral-500">Discover your signature shade.</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-rose-600 px-8 py-3 font-semibold text-white hover:bg-rose-700"
        >
          Shop lipsticks
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl font-bold">Your cart</h1>
      <div className="mt-6 divide-y divide-neutral-200">
        {items.map((i) => (
          <div key={i.slug} className="flex items-center gap-4 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.image} alt={i.name} className="h-20 w-20 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-semibold">{i.name}</p>
              <p className="text-sm text-neutral-500">{i.shade}</p>
            </div>
            <input
              type="number"
              min={1}
              value={i.qty}
              onChange={(e) => setQty(i.slug, Number(e.target.value))}
              className="w-16 rounded-lg border border-neutral-300 px-2 py-1 text-center"
              aria-label={`Quantity for ${i.name}`}
            />
            <p className="w-20 text-right font-semibold">{formatPrice(i.price * i.qty)}</p>
            <button
              onClick={() => remove(i.slug)}
              className="text-sm text-rose-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-neutral-200 pt-6">
        <p className="text-lg font-bold">Total: {formatPrice(total)}</p>
        <Link
          href="/checkout"
          className="rounded-full bg-rose-600 px-8 py-3 font-semibold text-white hover:bg-rose-700"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}