import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`/products/${product.slug}`}
      className="group rounded-2xl border border-neutral-200 bg-white overflow-hidden transition hover:shadow-lg"
    >
      <div className="relative aspect-square bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`${product.name} - ${product.shade}`}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-neutral-400">{product.shade}</p>
        <h3 className="font-semibold text-neutral-900">{product.name}</h3>
        <p className="mt-1 text-sm text-neutral-500">
          ★ {product.rating} ({product.reviews})
        </p>
        <p className="mt-2 font-bold text-rose-700">
          {formatPrice(product.price)}
          {product.compareAt && (
            <span className="ml-2 text-sm font-normal text-neutral-400 line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </p>
      </div>
    </a>
  );
}