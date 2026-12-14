import Image from "next/image";
import Link from "next/link";
import { formatDollars, formatTokens, type Product } from "@/data/products";

export function ProductCard({ product: p, index }: { product: Product; index: number }) {
  return (
    <Link
      href={`/products/${p.slug}`}
      className={`block rounded-xl border border-line bg-panel p-4 transition-transform duration-200 hover:scale-105 hover:border-accent focus-visible:border-accent focus-visible:outline-none ${index % 2 ? "hover:rotate-2" : "hover:-rotate-2"}`}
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
  );
}
