export function SiteFooter() {
  return (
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
  );
}
