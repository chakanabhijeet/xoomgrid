import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import FeaturedServices from "@/components/sections/FeaturedServices";
import Industries from "@/components/sections/Industries";
import WhyUs from "@/components/sections/WhyUs";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedServices />
      <Industries handwritten />
      <WhyUs />
      <FAQ />
      <CTA />
    </>
  );
}