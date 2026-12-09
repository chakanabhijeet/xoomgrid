import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative bg-slate-950 border-y border-slate-800">
      <div className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative max-w-6xl mx-auto px-4 py-8 sm:py-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 text-white">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur px-4 py-4 sm:py-5 text-center"
          >
            <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-red-300 bg-clip-text text-transparent break-words">
              {s.value}
            </p>
            <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-400 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}