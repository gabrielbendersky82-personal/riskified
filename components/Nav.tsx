"use client";

import { useEffect, useState } from "react";
import { content } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { links, cta } = content.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-bg/80 backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-content items-center justify-between px-6 lg:px-8">
        <a href="#top" className="text-xl font-light tracking-tight text-fg">
          {content.name.toLowerCase()}
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="text-[15px] text-fg-2 transition-colors hover:text-muted"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={`mailto:${content.email}`}
            className="rounded-full border border-line-strong px-5 py-2 text-sm text-fg transition-colors hover:border-fg"
          >
            {cta}
          </a>
        </div>
      </nav>
    </header>
  );
}
