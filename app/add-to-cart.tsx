"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "./cart";

const confirmations = [
  "Tokens spent ✓",
  "Added. No refunds.",
  "In the bag. Agents approve.",
  "Added. Worker's hand is up ✋",
  "Spent. Worth it.",
];

function useConfirmation() {
  const [text, setText] = useState<string | null>(null);
  const n = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = () => {
    setText(confirmations[n.current++ % confirmations.length]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setText(null), 1600);
  };
  return [text, show] as const;
}

export function AddToCart({
  product,
  variantId,
  compact = false,
}: {
  product: Product;
  variantId?: string;
  compact?: boolean;
}) {
  return compact ? (
    <QuickAdd product={product} />
  ) : (
    <FullAdd product={product} variantId={variantId} />
  );
}

function FullAdd({ product, variantId }: { product: Product; variantId?: string }) {
  const { add } = useCart();
  const [text, show] = useConfirmation();
  const needsSize = !!product.variants && !variantId;
  return (
    <button
      type="button"
      disabled={needsSize}
      onClick={() => {
        add(product, variantId);
        show();
      }}
      className="rounded-md border-2 border-black bg-accent px-6 py-3 font-mono font-bold text-black shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#000] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
    >
      {needsSize ? "Pick a size first" : (text ?? "Add to cart")}
      <span role="status" className="sr-only">
        {text}
      </span>
    </button>
  );
}

function QuickAdd({ product }: { product: Product }) {
  const { add } = useCart();
  const [text, show] = useConfirmation();
  const [picking, setPicking] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!picking) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setPicking(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPicking(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [picking]);

  const choose = (variantId?: string) => {
    add(product, variantId);
    setPicking(false);
    show();
  };

  return (
    <div ref={box} className="absolute right-6 top-6 z-10 flex flex-col items-end gap-2">
      <button
        type="button"
        aria-label={`Add ${product.name} to cart`}
        aria-expanded={product.variants ? picking : undefined}
        onClick={() => (product.variants ? setPicking((v) => !v) : choose())}
        className="grid h-10 w-10 place-items-center rounded-full border-2 border-black bg-accent font-mono text-xl font-bold leading-none text-black shadow-[3px_3px_0_#000] transition-transform hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#000]"
      >
        {picking ? "×" : "+"}
      </button>
      {picking && product.variants && (
        <div
          role="group"
          aria-label="Pick a size"
          className="flex gap-1.5 rounded-lg border-2 border-black bg-panel p-1.5 shadow-[4px_4px_0_#000]"
        >
          {product.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => choose(v.id)}
              className="min-w-9 rounded-md border-2 border-black bg-accent px-2 py-1 font-mono text-sm font-bold text-black hover:bg-white"
            >
              {v.name}
            </button>
          ))}
        </div>
      )}
      {text && (
        <span
          role="status"
          className="pop whitespace-nowrap rounded-md border-2 border-black bg-white px-2 py-1 font-mono text-xs font-bold text-black shadow-[3px_3px_0_#000]"
        >
          {text}
        </span>
      )}
    </div>
  );
}
