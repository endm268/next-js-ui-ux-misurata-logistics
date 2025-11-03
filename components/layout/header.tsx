"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";

const navLinks = [
  { label: "Overview", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo / brand */}
        <Link
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
            <PackageSearch className="h-4 w-4 text-emerald-400" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">
              Misurata Logistics
            </span>
            <span className="block text-[10px] font-normal text-muted-foreground">
              Port · Customs · Delivery
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-xs text-muted-foreground md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative pb-1 transition hover:text-foreground after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-sky-400 after:to-emerald-400 after:transition-all hover:after:w-full">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA + mode toggle */}
        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            className="rounded-full px-5 py-1.5 text-xs font-semibold shadow-md shadow-sky-500/30 dark:shadow-emerald-500/30">
            <Link href="#quote">Request quote</Link>
          </Button>
          <ModeToggle />
        </div>

        {/* Mobile: mode toggle + menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <ModeToggle />
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-xl"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <div className="border-t border-border bg-popover/95 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 text-sm text-foreground">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                {link.label}
              </Link>
            ))}

            <Button
              asChild
              className="mt-2 w-full rounded-full py-2 text-xs font-semibold shadow-md shadow-emerald-500/30">
              <Link href="#quote">Request quote</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
