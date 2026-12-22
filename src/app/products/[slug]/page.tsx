import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { AddToCartButton } from "@/components/add-to-cart";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
      </div>
      <div>
        <p className="text-sm uppercase tracking-wide text-neutral-400">{product.shade}</p>
        <h1 className="mt-1 text-3xl font-black">{product.name}</h1>
        <p className="mt-2 text-sm text-neutral-500">
          ★ {product.rating} · {product.reviews} reviews
        </p>
        <p className="mt-4 text-2xl font-bold text-rose-700">
          {formatPrice(product.price)}
          {product.compareAt && (
            <span className="ml-3 text-lg font-normal text-neutral-400 line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </p>
        <p className="mt-6 text-neutral-600">{product.description}</p>
        <AddToCartButton product={product} />
        <ul className="mt-8 space-y-2 text-sm text-neutral-500">
          <li>✓ Free shipping over $25</li>
          <li>✓ Cruelty-free &amp; vegan</li>
          <li>✓ 30-day returns</li>
        </ul>
      </div>
    </div>
  );
}