import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-rose-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-rose-500">New Collection</p>
          <h1 className="text-4xl font-black tracking-tight text-neutral-900 md:text-6xl">
            Lips that speak <span className="text-rose-600">first.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-600">
            Velvet-matte &amp; satin-glide lipsticks. 12-hour wear, cruelty-free, vegan.
          </p>
          <a
            href="#shop"
            className="mt-8 inline-block rounded-full bg-rose-600 px-8 py-3 font-semibold text-white transition hover:bg-rose-700"
          >
            Shop the collection
          </a>
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-8 text-2xl font-bold">All shades</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}