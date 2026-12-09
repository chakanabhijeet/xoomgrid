import Button from "@/components/ui/Button";

const tiles = [
  { icon: "🏭", label: "Industrial IoT" },
  { icon: "💻", label: "Custom Software" },
  { icon: "🧩", label: "Full-Stack" },
  { icon: "🎨", label: "UI/UX Design" },
  { icon: "📱", label: "Mobile Apps" },
  { icon: "☁️", label: "Cloud & DevOps" },
];

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50/80 via-white to-slate-100">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-red-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-red-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
            Our Services
          </span>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-[var(--brand)] to-rose-500 bg-clip-text text-transparent">
              build, connect and scale
            </span>
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            From industrial IoT and custom software to websites, design and
            cloud support, one team handles the whole chain so your systems work
            together.
          </p>
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button href="/contact" className="w-full sm:w-auto">Get a Free Consultation</Button>
            <Button href="#explore" variant="outline" className="w-full sm:w-auto bg-white/80">Browse Services</Button>
          </div>
          <div className="mt-7 sm:mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> 12 service areas</span>
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> Hardware + software</span>
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> Support after launch</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {tiles.map((t, i) => (
            <div
              key={t.label}
              style={{ animationDelay: `${i * 300}ms` }}
              className={`animate-float p-4 sm:p-5 rounded-2xl bg-white/95 border border-slate-200/80 shadow-lg shadow-slate-900/5 text-center ${
                i % 2 === 1 ? "sm:translate-y-4" : ""
              }`}
            >
              <div className="text-3xl">{t.icon}</div>
              <p className="mt-2 text-sm font-semibold text-slate-800">{t.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}