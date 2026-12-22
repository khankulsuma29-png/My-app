"use client";

import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (items.length === 0 && !placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <Link href="/" className="mt-6 inline-block text-rose-600 hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-rose-700">Order placed 🎉</h1>
        <p className="mt-3 text-neutral-600">
          Order <span className="font-mono font-bold">{orderId ?? ""}</span> is confirmed. A confirmation email is on its way.
        </p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-rose-600 px-8 py-3 font-semibold text-white hover:bg-rose-700">
          Back to shop
        </Link>
      </div>
    );
  }

  const shipping = total >= 25 ? 0 : 4.99;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          clear();
          setOrderId(`LIP-${Math.floor(100000 + Math.random() * 900000)}`);
          setPlaced(true);
        }}
      >
        <input required placeholder="Full name" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
        <input required type="email" placeholder="Email" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
        <input required placeholder="Address" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="City" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
          <input required placeholder="ZIP code" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
        </div>
        <input required placeholder="Card number (demo)" className="w-full rounded-xl border border-neutral-300 px-4 py-3" />
        <div className="rounded-2xl bg-neutral-50 p-4 text-sm">
          <div className="flex justify-between py-1">
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-neutral-200 pt-2 font-bold">
            <span>Total</span>
            <span>{formatPrice(total + shipping)}</span>
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-rose-600 py-3 font-semibold text-white hover:bg-rose-700"
        >
          Place order
        </button>
        <p className="text-center text-xs text-neutral-400">
          Demo checkout — no real payment is processed.
        </p>
      </form>
    </div>
  );
}