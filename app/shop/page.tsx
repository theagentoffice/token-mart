import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { categories, products, type Category } from "@/data/products";
import { ProductCard } from "../product-card";

export const metadata: Metadata = {
  title: "Shop | Token Mart",
};

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low → high" },
  { id: "price-desc", label: "Price: high → low" },
  { id: "name", label: "Name: A → Z" },
] as const;

type SortId = (typeof sorts)[number]["id"];

function pick<T extends string>(value: string | string[] | undefined, allowed: readonly T[]) {
  return allowed.find((a) => a === value);
}

function shopHref(category?: Category, sort?: SortId) {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (sort && sort !== "featured") query.set("sort", sort);
  const qs = query.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

const chipClass = (active: boolean) =>
  `rounded-full border px-4 py-1.5 font-mono text-sm transition-colors focus-visible:outline-none ${
    active
      ? "border-accent bg-accent text-black"
      : "border-line text-muted hover:border-accent hover:text-accent focus-visible:border-accent"
  }`;

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <Suspense>
      <Shop searchParams={searchParams} />
    </Suspense>
  );
}

async function Shop({ searchParams }: Pick<PageProps<"/shop">, "searchParams">) {
  const params = await searchParams;
  const category = pick(
    params.category,
    categories.map((c) => c.id),
  );
  const sort = pick(
    params.sort,
    sorts.map((s) => s.id),
  ) ?? "featured";

  const shown = products.filter((p) => !category || p.category === category);
  if (sort === "price-asc") shown.sort((a, b) => a.priceCents - b.priceCents);
  if (sort === "price-desc") shown.sort((a, b) => b.priceCents - a.priceCents);
  if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <h1 className="text-4xl font-semibold tracking-tight">The whole shelf</h1>
      <p className="mt-2 text-muted">Every item. No agent was harmed in the making of this catalog.</p>

      <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
        <Link href={shopHref(undefined, sort)} aria-current={!category ? "page" : undefined} className={chipClass(!category)}>
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={shopHref(c.id, sort)}
            aria-current={category === c.id ? "page" : undefined}
            className={chipClass(category === c.id)}
          >
            {c.label}
          </Link>
        ))}
      </nav>

      <nav aria-label="Sort" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">Sort</span>
        {sorts.map((s) => (
          <Link
            key={s.id}
            href={shopHref(category, s.id)}
            aria-current={sort === s.id ? "true" : undefined}
            className={`underline-offset-4 hover:text-accent ${sort === s.id ? "font-semibold text-accent underline" : "text-muted"}`}
          >
            {s.label}
          </Link>
        ))}
      </nav>

      {shown.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-line bg-panel p-12 text-center">
          <p className="font-mono text-accent">404: merch not found</p>
          <p className="mt-2 text-muted">The agents looked everywhere. Even in node_modules.</p>
          <Link href="/shop" className="mt-4 inline-block underline underline-offset-4 hover:text-accent">
            Clear filters
          </Link>
        </div>
      )}
    </section>
  );
}
