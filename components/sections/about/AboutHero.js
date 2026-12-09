import Image from "next/image";
import Button from "@/components/ui/Button";
import { aboutData } from "@/lib/data";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50/80 via-white to-slate-100">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-red-100 text-xs font-semibold uppercase tracking-widest text-[var(--brand)]">
            About XoomGrid
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            We connect machines,{" "}
            <span className="bg-gradient-to-r from-[var(--brand)] to-rose-500 bg-clip-text text-transparent">
              software and people
            </span>
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">{aboutData.intro}</p>

          <ul className="mt-5 sm:mt-6 grid gap-2.5 sm:grid-cols-2">
            {aboutData.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-[var(--brand)] text-xs font-bold">
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button href="/contact" className="w-full sm:w-auto">Work With Us</Button>
            <Button href="/services" variant="outline" className="w-full sm:w-auto bg-white/80">Our Services</Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-200/80 border-2 border-white">
          <Image
            src="/images/about/about-hero.jpg"
            alt="XoomGrid technology studio"
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}