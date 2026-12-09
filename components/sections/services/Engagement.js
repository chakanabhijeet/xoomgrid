import Link from "next/link";
import { engagementModels } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Engagement() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle
        eyebrow="Engagement"
        title="Ways to Work With Us"
        subtitle="Pick the model that matches your project. Not sure which one? We will help you choose."
      />
      <div className="grid gap-8 md:gap-6 md:grid-cols-3 items-stretch pt-2 md:pt-0">
        {engagementModels.map((m) => (
          <div
            key={m.title}
            className={`relative flex flex-col p-7 rounded-2xl border transition hover:-translate-y-1 ${
              m.highlight
                ? "bg-gradient-to-br from-slate-950 via-slate-900 to-red-900 border-red-800 text-white shadow-xl shadow-red-200/50 md:scale-105"
                : "bg-white border-slate-200 hover:border-red-200 hover:shadow-lg"
            }`}
          >
            {m.highlight && (
              <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-[var(--brand)] text-white text-xs font-bold shadow-sm">
                Most Flexible
              </span>
            )}
            <h3 className="text-xl font-bold">{m.title}</h3>
            <p className={`mt-2 text-sm ${m.highlight ? "text-slate-300" : "text-slate-600"}`}>
              {m.desc}
            </p>
            <ul className="mt-5 space-y-2 flex-1">
              {m.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm">
                  <span className={m.highlight ? "text-red-400" : "text-[var(--brand)]"}>✔</span>
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={`mt-6 text-center px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                m.highlight
                  ? "bg-white text-slate-900 hover:bg-slate-100"
                  : "border border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
              }`}
            >
              Discuss This Option
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}