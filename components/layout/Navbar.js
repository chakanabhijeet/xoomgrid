"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // set correct state on first load
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 border-slate-200 shadow-sm"
          : "bg-white/80 border-transparent"
      }`}
    >
      <nav
        className={`max-w-6xl mx-auto px-4 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-16" : "h-20 md:h-24"
        }`}
      >
        {/* Logo + XoomGrid lockup */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div
            className={`relative shrink-0 rounded-xl bg-white ring-1 ring-slate-200/80 shadow-xs overflow-hidden transition-all duration-300 group-hover:ring-red-200 ${
              scrolled ? "h-10 w-10 p-0.5" : "h-12 w-12 md:h-14 md:w-14 p-1"
            }`}
          >
            <Image
              src="/images/logo/xoomgrid.webp"
              alt={`${site.name} logo`}
              fill
              preload
              sizes="(max-width: 768px) 48px, 56px"
              className="object-contain"
            />
          </div>
          <div className="leading-none">
            <span
              className={`font-extrabold tracking-tight transition-all duration-300 ${
                scrolled ? "text-xl" : "text-xl md:text-2xl"
              }`}
            >
              <span className="text-[var(--brand)]">xoom</span>
              <span className="text-slate-900">grid</span>
            </span>
            <span className="hidden sm:block text-[10px] font-medium tracking-wider text-slate-400 mt-0.5">
              connecting dots · creating values
            </span>
          </div>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-4">
          <ul className="flex items-center gap-1 rounded-full bg-slate-100/80 p-1 border border-slate-200/70">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`block px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      active
                        ? "bg-white text-[var(--brand)] font-semibold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold shadow-sm hover:bg-[var(--brand)] hover:shadow-red-600/20 hover:-translate-y-0.5 transition-all"
          >
            Get a Quote →
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl text-xl text-slate-700 hover:bg-slate-100 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block py-2 px-3 rounded-xl font-medium transition ${
                  pathname === l.href
                    ? "text-[var(--brand)] bg-red-50/80 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 rounded-xl bg-[var(--brand)] text-white font-semibold shadow-sm"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}