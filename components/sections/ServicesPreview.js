import { services } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";

export default function ServicesPreview() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          title="All Our Services"
          subtitle="Everything you need under one roof, from idea to launch and beyond."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(4, 12).map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Button href="/services">See All Services</Button>
        </div>
          </div>

      <div className="text-center mt-16">
        <Button href="/services">View All 12 Services</Button>
      </div>
    </section>
  );
}