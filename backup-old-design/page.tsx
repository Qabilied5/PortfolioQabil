import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStack from "@/components/sections/TechStack";
import Design from "@/components/sections/Design";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Design />
      <Process />
      <Work />
      <Services />
      <Contact />
    </>
  );
}