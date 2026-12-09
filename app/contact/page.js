import { Suspense } from "react";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactInfo from "@/components/sections/contact/ContactInfo";
import ContactForm from "@/components/sections/contact/ContactForm";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Contact | XoomGrid",
  description:
    "Get in touch with XoomGrid for industrial IoT, custom software, web and design projects. We reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-5 items-start">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <ContactInfo />
          </div>
          <div className="lg:col-span-3 order-1 lg:order-2">
            <Suspense
              fallback={
                <div className="h-96 rounded-2xl border border-slate-200 bg-slate-50 animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      <FAQ />
      <CTA />
    </>
  );
}