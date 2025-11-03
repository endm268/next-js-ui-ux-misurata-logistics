export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-muted/40">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 text-xs text-muted-foreground">
        <span>© {year} Misurata Logistics. All rights reserved.</span>

        <div className="flex items-center gap-4">
          <a href="#top" className="hover:text-foreground">
            Back to top
          </a>
          <a
            href="mailto:info@example.com"
            className="hidden sm:inline hover:text-foreground">
            info@example.com
          </a>
        </div>
      </div>
    </footer>
  );
}
