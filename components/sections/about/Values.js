import { aboutData } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Values() {
  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Our Principles"
          title="What We Stand For"
          subtitle="The principles behind every project we take on."
        />
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aboutData.values.map((v) => (
            <div
              key={v.title}
              className="group p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 hover:border-red-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-100/40 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-50 group-hover:bg-red-50 flex items-center justify-center text-2xl transition">
                {v.icon}
              </div>
              <h3 className="mt-3.5 font-bold text-lg text-slate-900">{v.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}