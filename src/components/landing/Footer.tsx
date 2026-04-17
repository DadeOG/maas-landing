export function Footer() {
  return (
    <footer
      id="footer"
      aria-labelledby="footer-heading"
      className="w-full border-t bg-muted/30"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading text-base font-medium text-foreground">
          Dade Studio
        </p>
        <nav aria-label="Legal and contact links">
          <ul className="flex items-center gap-4">
            <li>
              <a href="/privacy" className="hover:text-foreground hover:underline">
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-foreground hover:underline">
                Terms
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@dade.studio"
                className="hover:text-foreground hover:underline"
              >
                hello@dade.studio
              </a>
            </li>
          </ul>
        </nav>
        <div className="text-xs">
          <p>© 2026 Dade Studio</p>
        </div>
      </div>
    </footer>
  );
}
