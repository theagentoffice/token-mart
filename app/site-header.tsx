import Link from "next/link";
import { Marquee } from "./fun";

export function SiteHeader() {
  return (
    <>
      <Marquee />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-mono text-lg font-semibold tracking-tight">
            token<span className="text-accent">_</span>mart
          </Link>
          <div className="flex items-center gap-4">
          <Link href="/shop" className="font-mono text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none">
            Shop
          </Link>
          <div className="group relative">
            <button
              type="button"
              aria-label="Cart (still compiling)"
              aria-describedby="cart-tooltip"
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
            <span
              id="cart-tooltip"
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-md border-2 border-black bg-accent px-3 py-1.5 font-mono text-xs font-bold text-black opacity-0 shadow-[4px_4px_0_#000] transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
              Cart is still compiling…
            </span>
          </div>
          </div>
        </div>
      </header>
    </>
  );
}
