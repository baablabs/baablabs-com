import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Projects } from "@/components/sections/Projects";
import { BenchmarkHighlight } from "@/components/sections/BenchmarkHighlight";
import { Timeline } from "@/components/sections/Timeline";
import { Principles } from "@/components/sections/Principles";
import { LatestResearch } from "@/components/sections/LatestResearch";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Philosophy />
        <Projects />
        <BenchmarkHighlight />
        <Timeline />
        <Principles />
        <LatestResearch />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
