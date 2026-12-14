"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { formatDollars, formatTokens } from "@/data/products";
import { useCart, type CartLine } from "./cart";

export function CartDrawer() {
  const { isOpen, close, lines, count, subtotalCents } = useCart();
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!panel.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} inert={!isOpen}>
      <div
        onClick={close}
        aria-hidden
        className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-2 border-black bg-panel shadow-[-8px_0_0_var(--accent)] transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b-2 border-black bg-accent px-5 py-4 text-black">
          <h2 className="font-mono text-lg font-bold">
            your_cart <span className="tabular-nums">({count})</span>
          </h2>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-black bg-white font-mono text-lg font-bold leading-none shadow-[2px_2px_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            ×
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <p className="font-mono text-2xl font-bold">No tokens spent yet.</p>
            <p className="text-muted">Your agents are idle and so is this cart. Fix one of those.</p>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((line) => (
                <CartItem key={line.key} line={line} />
              ))}
            </ul>
            <div className="border-t-2 border-black bg-background px-5 py-5">
              <p className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-sm uppercase tracking-widest text-muted">Subtotal</span>
                <span className="text-2xl font-semibold tabular-nums">{formatDollars(subtotalCents)}</span>
              </p>
              <p className="mt-1 text-right font-mono text-xs text-accent">{formatTokens(subtotalCents)}</p>
              <p className="mt-3 text-xs text-muted">Prices already include the 10% hallucination fee.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function CartItem({ line }: { line: CartLine }) {
  const { setQuantity, remove } = useCart();
  const { product, variant, quantity, key } = line;
  const step =
    "grid h-8 w-8 place-items-center rounded-md border-2 border-black bg-accent font-mono font-bold leading-none text-black active:translate-y-0.5";
  return (
    <li className="flex gap-4 py-4">
      <Image
        src={product.image}
        alt=""
        width={80}
        height={80}
        className="h-20 w-20 shrink-0 rounded-lg border-2 border-black"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="font-medium leading-snug">{product.name}</p>
        {variant && <p className="mt-0.5 font-mono text-xs text-muted">Size: {variant.name}</p>}
        <p className="mt-1 text-sm tabular-nums">{formatDollars(product.priceCents * quantity)}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => setQuantity(key, quantity - 1)}
              className={step}
            >
              −
            </button>
            <span className="min-w-6 text-center font-mono tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.name}`}
              onClick={() => setQuantity(key, quantity + 1)}
              className={step}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(key)}
            aria-label={`Remove ${product.name}`}
            className="font-mono text-xs text-muted underline-offset-2 hover:text-[#ff5f57] hover:underline focus-visible:text-[#ff5f57] focus-visible:outline-none"
          >
            remove
          </button>
        </div>
      </div>
    </li>
  );
}
