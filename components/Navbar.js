"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar({ name, links }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // The link of the page we are on gets the highlighted style.
  const linkClass = (href) =>
    `px-3 py-2 font-bold transition-colors ${
      pathname === href ? "bg-accent text-black" : "hover:bg-ink hover:text-page"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-page">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="font-display text-2xl uppercase tracking-wide">
          {name}
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden gap-1 md:flex" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="border-2 border-ink px-3 py-2 font-bold md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t-2 border-ink px-5 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`block ${linkClass(link.href)}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
