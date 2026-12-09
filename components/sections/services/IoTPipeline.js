import { pipelineSteps } from "@/lib/data";

export default function IoTPipeline() {
  return (
    <section className="relative bg-slate-950 py-14 md:py-20 overflow-hidden">
      <div className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
            How IoT Works With Us
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            From machine to dashboard
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-400">
            We handle every layer, so the data from your equipment becomes
            decisions you can act on.
          </p>
        </div>

        {/* Animated line (desktop) */}
        <div className="relative hidden md:block h-0.5 bg-slate-800 mx-16 mb-10">
          <span className="animate-flow absolute -top-1 h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_3px_rgba(239,68,68,0.85)]" />
        </div>

        <div className="grid gap-8 sm:gap-6 sm:grid-cols-2 md:grid-cols-4 pt-2 md:pt-0">
          {pipelineSteps.map((s, i) => (
            <div
              key={s.title}
              className="relative p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center transition hover:-translate-y-1 hover:border-red-500/60"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[var(--brand)] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                {i + 1}
              </span>
              <div className="text-4xl">{s.icon}</div>
              <h3 className="mt-3 font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}