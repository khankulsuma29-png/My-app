export type Product = {
  id: string;
  slug: string;
  name: string;
  shade: string;
  price: number;
  compareAt?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "velvet-matte-cream",
    name: "Velvet Matte Lipstick",
    shade: "Cream Blush",
    price: 14.99,
    compareAt: 19.99,
    image: "/products/lipstick-1.svg",
    description:
      "A weightless velvet-matte formula with 12-hour wear, rich pigment, and a breathable feel that never dries your lips.",
    rating: 4.8,
    reviews: 214,
    badge: "Best Seller",
  },
  {
    id: "2",
    slug: "velvet-matte-rose",
    name: "Velvet Matte Lipstick",
    shade: "Rose Petal",
    price: 14.99,
    image: "/products/lipstick-2.svg",
    description:
      "A soft rose-pink matte that flatters every skin tone. Non-drying, smudge-proof, kiss-proof.",
    rating: 4.7,
    reviews: 168,
  },
  {
    id: "3",
    slug: "velvet-matte-berry",
    name: "Velvet Matte Lipstick",
    shade: "Berry Bold",
    price: 16.99,
    image: "/products/lipstick-3.svg",
    description:
      "A deep berry statement shade with one-swipe pigment payoff and all-day comfort.",
    rating: 4.9,
    reviews: 302,
    badge: "New",
  },
  {
    id: "4",
    slug: "satin-glide-nude",
    name: "Satin Glide Lipstick",
    shade: "Warm Nude",
    price: 13.99,
    image: "/products/lipstick-4.svg",
    description:
      "Creamy satin finish with hydrating shea butter and jojoba oil. Your everyday nude, perfected.",
    rating: 4.6,
    reviews: 97,
  },
  {
    id: "5",
    slug: "satin-glide-plum",
    name: "Satin Glide Lipstick",
    shade: "Plum Noir",
    price: 16.99,
    compareAt: 18.99,
    image: "/products/lipstick-5.svg",
    description:
      "A sophisticated plum with a luminous satin finish. Conditioning, high-pigment, effortless.",
    rating: 4.7,
    reviews: 141,
    badge: "Sale",
  },
  {
    id: "6",
    slug: "satin-glide-coral",
    name: "Satin Glide Lipstick",
    shade: "Coral Crush",
    price: 14.99,
    image: "/products/lipstick-6.svg",
    description:
      "A bright, cheerful coral with buttery application and a cushiony satin finish.",
    rating: 4.5,
    reviews: 88,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
