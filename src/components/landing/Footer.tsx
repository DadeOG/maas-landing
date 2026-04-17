type FooterLink = { label: string; href: string };

type FooterColumn = {
  heading: string;
  links: ReadonlyArray<FooterLink>;
};

const columns: ReadonlyArray<FooterColumn> = [
  {
    heading: "Column one heading",
    links: [
      { label: "Link one goes here", href: "#" },
      { label: "Link two goes here", href: "#" },
      { label: "Link three goes here", href: "#" },
    ],
  },
  {
    heading: "Column two heading",
    links: [
      { label: "Link one goes here", href: "#" },
      { label: "Link two goes here", href: "#" },
    ],
  },
  {
    heading: "Column three heading",
    links: [
      { label: "Link one goes here", href: "#" },
      { label: "Link two goes here", href: "#" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      aria-labelledby="footer-heading"
      className="w-full border-t bg-muted/30"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-base font-medium">
              Brand name goes here
            </p>
            <p className="text-sm text-muted-foreground">
              Short description of the site goes here.
            </p>
          </div>
          {columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h3 className="mb-3 text-sm font-medium">{column.heading}</h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-foreground hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {currentYear} Brand name goes here. All rights reserved.</p>
          <p>Footer tagline goes here.</p>
        </div>
      </div>
    </footer>
  );
}
