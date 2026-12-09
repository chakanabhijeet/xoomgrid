import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[42rem] rounded-full bg-red-600/20 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 py-16 md:py-24 text-center text-white">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full bg-white/10 border border-white/15 text-red-200 text-xs font-semibold uppercase tracking-widest">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
          Connecting Dots · Creating Values
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight">
          Ready to build something smart?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
          Tell us about your machine, workflow, or software idea. Our team replies within 24 hours with a clear technical roadmap.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button href="/contact" variant="light" className="w-full sm:w-auto">Start a Conversation →</Button>
          <Button href="/services" variant="outline" className="w-full sm:w-auto !border-white/40 !text-white hover:!bg-white hover:!text-slate-900">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}