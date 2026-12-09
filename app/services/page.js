import ServicesHero from "@/components/sections/services/ServicesHero";
import ServiceExplorer from "@/components/sections/services/ServiceExplorer";
import IoTPipeline from "@/components/sections/services/IoTPipeline";
import Engagement from "@/components/sections/services/Engagement";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Services | XoomGrid",
  description:
    "Industrial IoT, custom software, full-stack development, UI/UX design, websites, mobile apps and cloud support from XoomGrid.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceExplorer />
      <IoTPipeline />
      <Engagement />
      <Process />
      <FAQ />
      <CTA />
    </>
  );
}