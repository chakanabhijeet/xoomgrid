export default function SectionTitle({ title, subtitle, eyebrow }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
      {eyebrow && (
        <span className="inline-block px-3 py-1 mb-3 rounded-full bg-red-50 border border-red-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}