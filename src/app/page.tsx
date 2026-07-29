import { Hero } from "@/components/sections/hero";
import { Identity } from "@/components/sections/identity";
import { Principles } from "@/components/sections/principles";
import { CurrentWork } from "@/components/sections/current-work";
import { Dashboard } from "@/components/sections/dashboard";
import { GridReveal } from "@/components/ui/grid-reveal";

export default function Home() {
  return (
    <>
      <GridReveal />
      <Hero />
      <Identity />
      <Principles />
      <CurrentWork />
      <Dashboard />
    </>
  );
}
