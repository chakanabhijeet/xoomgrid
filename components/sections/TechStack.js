"use client";
import { useMemo, useState } from "react";
import { techStack, techCategories } from "@/lib/data";

const dot = {
  Frontend: "bg-sky-500",
  Backend: "bg-emerald-500",
  Database: "bg-amber-500",
  "IoT & Hardware": "bg-rose-500",
  "Cloud & DevOps": "bg-violet-500",
  "Tools & Servers": "bg-slate-500",
};

const sorts = [
  { id: "cat", label: "Category" },
  { id: "az", label: "A → Z" },
  { id: "za", label: "Z → A" },
];

export default function TechStack() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("cat");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    let items = techStack.filter(
      (t) =>
        (cat === "All" || t.cat === cat) &&
        t.name.toLowerCase().includes(query.trim().toLowerCase())
    );

    items = [...items].sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      const byCat =
        techCategories.indexOf(a.cat) - techCategories.indexOf(b.cat);
      return byCat !== 0 ? byCat : a.name.localeCompare(b.name);
    });

    return items;
  }, [cat, sort, query]);

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--brand)]">
            Our Toolbox
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
            Technologies We Use
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600">
            Proven tools across software, servers and industrial hardware.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6 sm:mb-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2">
            {techCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`relative py-1 text-xs sm:text-sm font-medium transition-colors ${
                  cat === c
                    ? "text-[var(--brand)]"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {c}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-[var(--brand)] transition-all duration-300 ${
                    cat === c ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Search + sort */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools..."
              className="flex-1 min-w-0 sm:flex-none sm:w-48 px-3 py-2 text-base sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
            />
            <div className="flex shrink-0 rounded-lg border border-slate-200 p-0.5 bg-slate-50">
              {sorts.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSort(s.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${
                    sort === s.id
                      ? "bg-white text-[var(--brand)] shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mb-4">
          Showing {list.length} of {techStack.length} technologies
        </p>

        {/* Grid */}
        {list.length > 0 ? (
          <div
            key={`${cat}-${sort}`}
            className="grid gap-2.5 sm:gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          >
            {list.map((t, i) => (
              <div
                key={t.name}
                tabIndex={0}
                style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
                className="animate-fade-up group relative p-3 sm:p-4 rounded-xl border border-slate-200 bg-white outline-none transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)] hover:shadow-lg hover:shadow-red-100/50 focus-visible:border-[var(--brand)]"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${dot[t.cat]}`} />
                  <span className="text-[11px] uppercase tracking-wider text-slate-400">
                    {t.cat}
                  </span>
                </div>
                <p className="mt-2 font-semibold text-slate-900">{t.name}</p>

                {/* Description: always visible on mobile, reveals on hover on desktop */}
                <div className="grid transition-all duration-300 grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr]">
                  <p className="overflow-hidden text-xs leading-relaxed text-slate-500">
                    <span className="block pt-2">{t.desc}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500 py-12">
            No tools match &ldquo;{query}&rdquo;. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}