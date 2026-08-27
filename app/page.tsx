import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { FitQualifier } from "@/components/FitQualifier";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { ProblemFraming } from "@/components/ProblemFraming";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Services } from "@/components/Services";
import { StatsBar } from "@/components/StatsBar";
import { Testimonial } from "@/components/Testimonial";
import { ThinkingProcess } from "@/components/ThinkingProcess";

export default function HomePage() {
  return (
    <main className="site-shell">
      <Hero />
      <ProjectGrid />
      <About />
      <Philosophy />
      <ProblemFraming />
      <Services />
      <ThinkingProcess />
      <Testimonial />
      <StatsBar />
      <FitQualifier />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
