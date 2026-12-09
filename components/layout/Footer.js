import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { navLinks, site, services } from "@/lib/data";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand)] via-rose-500 to-slate-900" />
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid gap-8 sm:gap-10 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-white rounded-xl p-2 pr-3.5 shadow-sm hover:shadow-md transition"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
              <Image
                src="/images/logo/xoomgrid.webp"
                alt={`${site.name} logo`}
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div className="leading-none">
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-[var(--brand)]">xoom</span>
                <span className="text-slate-900">grid</span>
              </span>
              <span className="block text-[10px] font-medium text-slate-500 mt-1">
                connecting dots · creating values
              </span>
            </div>
          </Link>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">{site.tagline}</p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-400 hover:text-white transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.title}>
                <Link href="/services" className="text-slate-400 hover:text-white transition">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white transition">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="hover:text-white transition"
              >
                {site.phone}
              </a>
            </li>
            <li className="leading-relaxed break-words">{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 px-4 py-5 text-center text-xs text-slate-500">
        © <CopyrightYear /> {site.name}. All rights reserved.
      </div>
    </footer>
  );
}