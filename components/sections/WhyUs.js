import Image from "next/image";
import { whyUs } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function WhyUs() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle
        eyebrow="The XoomGrid Difference"
        title="Why Choose XoomGrid"
        subtitle="A technology partner that understands both machines and software."
      />
      <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-xl shadow-slate-900/10 border border-slate-200">
          <Image
            src="/images/home/why-us.jpg"
            alt="XoomGrid team collaborating on a project"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-4">
          {whyUs.map((w) => (
            <div
              key={w.title}
              className="flex gap-4 p-4 rounded-2xl border border-slate-200/80 bg-white hover:border-red-200 hover:shadow-md hover:shadow-red-100/30 transition"
            >
              <div className="shrink-0 h-10 w-10 rounded-xl bg-red-50 text-[var(--brand)] flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{w.title}</h3>
                <p className="mt-0.5 text-sm text-slate-600 leading-relaxed">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}