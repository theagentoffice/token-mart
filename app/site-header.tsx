"use client";

import Link from "next/link";
import { useCart } from "./cart";
import { Marquee } from "./fun";

export function SiteHeader() {
  const { count, pulse, open } = useCart();
  return (
    <>
      <Marquee />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-mono text-lg font-semibold tracking-tight">
            token<span className="text-accent">_</span>mart
          </Link>
          <div className="relative">
            <button
              type="button"
              onClick={open}
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
              className="rounded-full border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6.2" />
                <circle cx="9" cy="20" r="1.3" />
                <circle cx="17" cy="20" r="1.3" />
              </svg>
            </button>
            {count > 0 && (
              <span
                key={pulse}
                aria-hidden
                className="pop pointer-events-none absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full border-2 border-black bg-accent px-1 font-mono text-[11px] font-bold leading-none tabular-nums text-black"
              >
                {count}
              </span>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
