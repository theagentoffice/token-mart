import Link from "next/link";
import { categories, products } from "@/data/products";
import { RotatingWord, StickerWall, TokenCounter } from "./fun";
import { ProductCard } from "./product-card";

const featured = categories.flatMap((c) => products.find((p) => p.category === c.id) ?? []);

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 font-mono text-sm text-accent">$ npm install merch</p>
          <h1 className="min-h-[3.3em] text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Gear for managers of <RotatingWord />
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            Mugs, tees and stickers for people who let their agents do the
            work. Paid for in dollars. Priced in tokens.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-md bg-accent px-5 py-3 font-medium text-black transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Shop now
            </Link>
            <a
              href="https://theagentoffice.app"
              className="rounded-md border border-line px-5 py-3 font-medium hover:border-muted"
            >
              Who&apos;s building it? →
            </a>
          </div>
          <div className="mt-8">
            <TokenCounter />
          </div>
        </div>

        <StickerWall />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">
          Browse the aisles
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.id}`}
              className="block rounded-xl border border-line bg-panel p-6 transition-colors hover:border-accent focus-visible:border-accent focus-visible:outline-none"
            >
              <p className="text-lg font-semibold">{c.label}</p>
              <p className="mt-1 text-sm text-muted">{c.blurb}</p>
              <p className="mt-4 font-mono text-sm text-accent">Browse →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-sm uppercase tracking-widest text-muted">On the shelves</h2>
          <Link href="/shop" className="font-mono text-sm text-accent hover:underline">
            See all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
