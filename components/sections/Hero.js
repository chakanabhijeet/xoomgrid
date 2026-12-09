import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50/80 via-white to-slate-100">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-red-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-slate-200/50 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-red-100 shadow-xs text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)] animate-pulse" />
            Connecting Dots · Creating Values
          </span>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
            From factory floor to{" "}
            <span className="bg-gradient-to-r from-[var(--brand)] to-rose-500 bg-clip-text text-transparent">
              cloud dashboard
            </span>
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
            XoomGrid engineers industrial IoT systems, custom business software,
            and high-performance full-stack applications — turning disconnected
            operations into one intelligent grid.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button href="/contact" className="w-full sm:w-auto">Start a Project →</Button>
            <Button href="/services" variant="outline" className="w-full sm:w-auto bg-white/80">Explore Services</Button>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-wrap gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" /> Custom-engineered
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" /> Hardware + cloud
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" /> 24/7 support
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-white/90 backdrop-blur p-2.5 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-200/80">
            <div className="flex items-center justify-between px-3 pb-2 text-[11px] text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="tracking-wider uppercase text-[10px]">xoomgrid.com · live telemetry</span>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-white border border-slate-100">
              <Image
                src="/images/home/hero.jpg"
                alt="IoT dashboard and industrial software by XoomGrid"
                fill
                preload
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3 sm:hidden">
            <div className="bg-white rounded-xl shadow-sm px-3.5 py-2.5 border border-slate-200/80">
              <p className="text-[11px] text-slate-500">Live monitoring</p>
              <p className="text-sm font-bold text-[var(--brand)]">24/7 Real-time data</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm px-3.5 py-2.5 border border-slate-200/80">
              <p className="text-[11px] text-slate-500">Delivery</p>
              <p className="text-sm font-bold text-slate-900">End-to-end</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-white/95 backdrop-blur rounded-2xl shadow-xl shadow-slate-900/10 px-4 py-3 border border-slate-100">
            <span className="h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Live monitoring</p>
              <p className="font-bold text-slate-900 text-sm">24/7 Real-time data</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3 absolute -top-5 -right-5 bg-slate-900 text-white rounded-2xl shadow-xl px-4 py-3 border border-slate-800">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand)]" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Delivery</p>
              <p className="font-bold text-white text-sm">End-to-end</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}