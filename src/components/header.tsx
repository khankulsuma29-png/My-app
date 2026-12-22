"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-2xl font-black tracking-tight text-rose-700">
          Lipfy<span className="text-rose-400">.</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-neutral-700 md:flex">
          <Link href="/" className="hover:text-rose-700">Shop</Link>
          <Link href="/cart" className="hover:text-rose-700">Cart</Link>
          <Link href="/checkout" className="hover:text-rose-700">Checkout</Link>
        </nav>
        <Link
          href="/cart"
          className="relative rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
        >
          Cart
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-[11px] font-bold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}