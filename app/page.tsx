import Link from "next/link";

const categories = [
  { name: "Stickers", note: "for the laptop lid" },
  { name: "Drinkware", note: "for long agent runs" },
  { name: "Apparel", note: "for shipping on Fridays" },
  { name: "Desk", note: "for the human in the loop" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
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
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 font-mono text-sm text-accent">$ npm install merch</p>
            <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Gear for managers of agents.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              Mugs, tees and stickers for people who let their agents do the
              work. Paid for in dollars. Priced in tokens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-md bg-accent px-5 py-3 font-medium text-black">
                Shop is being built
              </span>
              <a
                href="https://theagentoffice.app"
                className="rounded-md border border-line px-5 py-3 font-medium hover:border-muted"
              >
                By whom? →
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-panel p-5 font-mono text-sm shadow-2xl">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <p className="text-muted"># the office, right now</p>
            <p className="mt-3"><span className="text-accent">worker-1</span> building the shop page…</p>
            <p><span className="text-accent">worker-2</span> building the cart…</p>
            <p><span className="text-accent">worker-3</span> wiring up checkout…</p>
            <p><span className="text-accent">worker-4</span> converting prices to tokens…</p>
            <p className="mt-3 text-muted">
              you: watching<span className="cursor">▍</span>
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">
            Coming to the shelves
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <div key={c.name} className="rounded-xl border border-line bg-panel p-6">
                <p className="text-lg font-medium">{c.name}</p>
                <p className="mt-1 text-sm text-muted">{c.note}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>Token Mart is a demo store, built by AI agents.</p>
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
