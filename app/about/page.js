import AboutHero from "@/components/sections/about/AboutHero";
import Story from "@/components/sections/about/Story";
import Values from "@/components/sections/about/Values";
import Stats from "@/components/sections/Stats";
import Process from "@/components/sections/Process";
import TechStack from "@/components/sections/TechStack";
import Industries from "@/components/sections/Industries";
import WhyUs from "@/components/sections/WhyUs";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "About | XoomGrid",
  description:
    "XoomGrid is a Pune-based technology studio building industrial IoT, custom software and full-stack applications.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Stats />
      <Values />
      <Process />
      <TechStack />
      <Industries />
      <WhyUs />
      <CTA />
    </>
  );
}