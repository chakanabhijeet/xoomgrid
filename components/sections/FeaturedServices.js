import Image from "next/image";
import { featuredServices } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function FeaturedServices() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle
        eyebrow="Core Capabilities"
        title="What We Build"
        subtitle="Core solutions that connect your machines, people and business data."
      />

      <div className="space-y-8 md:space-y-12">
        {featuredServices.map((s, i) => (
          <div
            key={s.title}
            className="group grid gap-6 md:gap-10 md:grid-cols-2 items-center rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-slate-50/70 p-5 sm:p-8 md:p-10 shadow-xs hover:border-red-100 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="relative aspect-[3/2] rounded-2xl overflow-hidden bg-white shadow-md border border-slate-200/80">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-xs font-bold text-[var(--brand)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                0{i + 1}
              </span>
              <h3 className="mt-3 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">{s.title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{s.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-[var(--brand)] text-xs font-bold">
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button
                  href={s.serviceParam ? `/contact?service=${encodeURIComponent(s.serviceParam)}` : "/contact"}
                  variant="outline"
                >
                  Discuss This →
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}