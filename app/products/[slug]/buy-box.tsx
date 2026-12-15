"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { AddToCart } from "@/app/add-to-cart";

export function BuyBox({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState<string>();
  return (
    <div className="mt-8 space-y-6">
      {product.variants && (
        <fieldset>
          <legend className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Size</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={variantId === v.id}
                onClick={() => setVariantId(v.id)}
                className={`min-w-12 rounded-md border-2 border-black px-3 py-2 font-mono text-sm font-bold shadow-[3px_3px_0_#000] ${variantId === v.id ? "bg-accent text-black" : "bg-panel text-foreground hover:bg-white hover:text-black"}`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <AddToCart product={product} variantId={variantId} />
    </div>
  );
}
