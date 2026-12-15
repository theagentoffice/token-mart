import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { formatDollars, formatTokens, products } from "@/data/products";
import { BuyBox } from "./buy-box";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </section>
  );
}

function ProductSkeleton() {
  return (
    <>
      <div className="aspect-square w-full animate-pulse rounded-2xl bg-panel" />
      <div className="space-y-4">
        <div className="h-10 w-3/4 animate-pulse rounded-md bg-panel" />
        <div className="h-6 w-full animate-pulse rounded-md bg-panel" />
        <div className="h-9 w-1/3 animate-pulse rounded-md bg-panel" />
      </div>
    </>
  );
}

async function ProductDetails({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <>
      <Image
        src={product.image}
        alt={product.name}
        width={600}
        height={600}
        priority
        className="aspect-square w-full rounded-2xl border-2 border-black shadow-[8px_8px_0_var(--accent)]"
      />
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">{product.name}</h1>
        <p className="mt-4 text-lg text-muted">{product.description}</p>
        <p className="mt-6 flex items-baseline gap-3">
          <span className="text-3xl font-semibold">{formatDollars(product.priceCents)}</span>
          <span className="font-mono text-sm text-accent">{formatTokens(product.priceCents)}</span>
        </p>
        <BuyBox product={product} />
      </div>
    </>
  );
}
