import { process } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Process() {
  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Workflow"
          title="How We Work"
          subtitle="A simple, transparent process from idea to launch."
        />
        <div className="relative">
          <div className="hidden md:block absolute top-11 left-12 right-12 border-t-2 border-dashed border-red-200" />
          <div className="relative grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-4">
            {process.map((p) => (
              <div
                key={p.step}
                className="group relative p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 hover:border-red-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-100/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-base font-extrabold text-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white transition">
                    {p.step}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200 group-hover:bg-[var(--brand)] transition" />
                </div>
                <h3 className="mt-4 font-bold text-lg text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}