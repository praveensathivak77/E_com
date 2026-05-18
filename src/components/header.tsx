"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Products", "/#products"],
  ["Categories", "/#categories"],
  ["About", "/#about"],
  ["AI Assistant", "/#assistant"],
  ["Contact", "/#contact"],
  ["Terms", "/terms"],
  ["Privacy", "/privacy"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 pointer-events-none">
      <nav
        className={`glass pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-lg px-4 transition-[height,background,border-color] duration-200 ${scrolled ? "h-16 bg-carbon/82" : "h-[76px]"}`}
      >
        <Link href="/" prefetch className="flex items-center gap-3 rounded-md outline-none transition hover:text-champagne focus-visible:ring-2 focus-visible:ring-champagne">
          <span className="grid size-10 place-items-center rounded-md bg-gradient-to-br from-ember to-champagne text-carbon shadow-glow">
            <ShoppingBag size={20} />
          </span>
          <span className="font-display text-xl font-semibold tracking-wide">{site.name}</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links.slice(0, 6).map(([label, href]) => (
            <Link prefetch={href.startsWith("/")} className="nav-link rounded-sm py-2 text-sm text-white/65 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne" href={href} key={label}>{label}</Link>
          ))}
        </div>
        <button aria-label="Open menu" className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/5 lg:hidden" onClick={() => setOpen(true)}>
          <Menu size={19} />
        </button>
      </nav>
      {open && (
        <div className="pointer-events-auto fixed inset-0 z-50 bg-black/70 backdrop-blur-xl lg:hidden">
          <div className="ml-auto h-full w-full max-w-sm border-l border-white/10 bg-carbon p-5">
            <button aria-label="Close menu" className="ml-auto grid size-10 place-items-center rounded-md border border-white/10" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
            <div className="mt-12 grid gap-5">
              {links.map(([label, href]) => (
                <Link onClick={() => setOpen(false)} className="text-2xl font-semibold text-white/85" href={href} key={label}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
