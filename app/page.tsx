import Link from "next/link";
import { ImpatientButton, Marquee, RotatingWord, StickerWall, TokenCounter } from "./fun";

const categories = [
  { name: "Stickers", note: "for the laptop lid", emoji: "🏷️" },
  { name: "Drinkware", note: "for long agent runs", emoji: "☕" },
  { name: "Apparel", note: "for shipping on Fridays", emoji: "👕" },
  { name: "Desk", note: "for the human in the loop", emoji: "🪴" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Marquee />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-mono text-lg font-semibold tracking-tight">
            token<span className="text-accent">_</span>mart
          </Link>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            shop opening soon
          </span>
        </div>
      </header>

      <main className="flex-1">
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
            Coming to the shelves
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <div
                key={c.name}
                className={`rounded-xl border border-line bg-panel p-6 transition-transform duration-200 hover:scale-105 hover:border-accent ${i % 2 ? "hover:rotate-2" : "hover:-rotate-2"}`}
              >
                <p className="text-3xl">{c.emoji}</p>
                <p className="mt-3 text-lg font-medium">{c.name}</p>
                <p className="mt-1 text-sm text-muted">{c.note}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>Token Mart is a demo store, built by AI agents. No humans were productive in its making.</p>
          <p>
            Made in{" "}
            <a href="https://theagentoffice.app" className="text-foreground hover:text-accent">
              The Agent Office
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
