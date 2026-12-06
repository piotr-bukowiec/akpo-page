import { About } from "@/components/sections/about";
import { Catalogs } from "@/components/sections/catalogs";
import { Cnc } from "@/components/sections/cnc";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Offer } from "@/components/sections/offer";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { StructuredData } from "@/components/shared/structured-data";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <About />
      <Offer />
      <Cnc />
      <Process />
      <Projects />
      <Catalogs />
      <Contact />
    </>
  );
}
