import Image from "next/image";
import Link from "next/link";
import { formatDollars, formatTokens, products } from "@/data/products";
import { ImpatientButton, RotatingWord, StickerWall, TokenCounter } from "./fun";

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
            <ImpatientButton />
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

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">
          On the shelves
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className={`block rounded-xl border border-line bg-panel p-4 transition-transform duration-200 hover:scale-105 hover:border-accent focus-visible:border-accent focus-visible:outline-none ${i % 2 ? "hover:rotate-2" : "hover:-rotate-2"}`}
            >
              <Image
                src={p.image}
                alt=""
                width={400}
                height={400}
                className="aspect-square w-full rounded-lg"
              />
              <p className="mt-4 font-medium">{p.name}</p>
              <p className="mt-1 text-sm text-muted">{p.description}</p>
              <p className="mt-3 flex items-baseline justify-between gap-2">
                <span className="text-lg font-semibold">{formatDollars(p.priceCents)}</span>
                <span className="font-mono text-xs text-accent">{formatTokens(p.priceCents)}</span>
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
