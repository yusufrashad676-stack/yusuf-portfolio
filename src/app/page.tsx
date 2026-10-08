import { Hero } from "@/components/sections/hero";
import { Identity } from "@/components/sections/identity";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Values } from "@/components/sections/values";
import { CurrentWork } from "@/components/sections/current-work";
import { GridReveal } from "@/components/ui/grid-reveal";

export default function Home() {
  return (
    <>
      <GridReveal />
      <Hero />
      <Identity />
      <Values />
      <Skills />
      <Experience />
      <Education />
      <CurrentWork />
    </>
  );
}
