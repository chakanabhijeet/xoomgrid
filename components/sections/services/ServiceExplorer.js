"use client";
import { useState } from "react";
import Link from "next/link";
import { serviceDetails, serviceCategories } from "@/lib/data";

const serviceParamMap = {
  "industrial-iot": "Industrial IoT",
  "custom-software": "Custom Software",
  "full-stack": "Full-Stack Development",
  "ui-ux-design": "UI/UX Design",
  "website-development": "Website",
  "mobile-apps": "Mobile App",
  "ai-automation": "AI & Automation",
  "cloud-devops": "Cloud & DevOps",
  "seo-performance": "SEO",
  "maintenance-support": "Maintenance & Support",
};

export default function ServiceExplorer() {
  const [cat, setCat] = useState("All");

  const list =
    cat === "All"
      ? serviceDetails
      : serviceDetails.filter((s) => s.cat === cat);

  const count = (c) =>
    c === "All"
      ? serviceDetails.length
      : serviceDetails.filter((s) => s.cat === c).length;

  return (
    <section id="explore" className="max-w-6xl mx-auto px-4 py-14 md:py-20 scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-2xl mx-auto text-center mb-8 md:mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--brand)]">
          What We Offer
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
          Services built around your business
        </h2>
        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600">
          Filter by category to find what fits your project.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
        {serviceCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition ${
              cat === c
                ? "bg-[var(--brand)] border-[var(--brand)] text-white shadow-md shadow-red-200"
                : "bg-white border-slate-200 text-slate-600 hover:border-[var(--brand)] hover:text-[var(--brand)]"
            }`}
          >
            {c}
            <span
              className={`ml-2 text-xs ${
                cat === c ? "text-red-100" : "text-slate-400"
              }`}
            >
              {count(c)}
            </span>
          </button>
        ))}
      </div>

      {/* Cards */}
      <div
        key={cat}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((s, i) => (
          <article
            key={s.slug}
            style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
            className="animate-fade-up group relative flex flex-col p-6 rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-red-100/60"
          >
            {/* top accent line */}
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--brand)] to-rose-500 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />

            <div className="flex items-start justify-between">
              <div className="h-14 w-14 rounded-xl bg-red-50 text-3xl flex items-center justify-center transition group-hover:bg-[var(--brand)] group-hover:scale-110">
                <span className="group-hover:[filter:brightness(0)_invert(1)]">{s.icon}</span>
              </div>
              {s.tag && (
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold">
                  {s.tag}
                </span>
              )}
            </div>

            <p className="mt-5 text-[11px] uppercase tracking-wider text-slate-400">
              {s.cat}
            </p>
            <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>

            <ul className="mt-4 space-y-2 flex-1">
              {s.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-slate-700">
                  <span className="text-[var(--brand)]">✔</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href={
                serviceParamMap[s.slug]
                  ? `/contact?service=${encodeURIComponent(serviceParamMap[s.slug])}`
                  : "/contact"
              }
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]"
            >
              Discuss this service
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}