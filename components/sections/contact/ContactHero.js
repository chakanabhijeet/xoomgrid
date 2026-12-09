import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50/80 via-white to-slate-100">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-200/35 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-20 grid gap-8 md:gap-10 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-red-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
            Contact Us
          </span>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-[var(--brand)] to-rose-500 bg-clip-text text-transparent">
              great together
            </span>
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Have an idea, a machine to connect or a system to improve? Share a
            few details and we will reply within 24 hours with next steps.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> Free consultation</span>
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> Reply within 24 hours</span>
            <span className="flex items-center gap-1.5"><span className="text-[var(--brand)]">●</span> Your details stay confidential</span>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-200/80 border-2 border-white">
          <Image
            src="/images/contact/contact.jpg"
            alt="Talk to the XoomGrid team"
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}