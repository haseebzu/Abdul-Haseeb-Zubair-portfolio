import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Services } from "@/components/Services";
import { Testimonial } from "@/components/Testimonial";
import { TechStack } from "@/components/TechStack";

export default function HomePage() {
  return (
    <main className="site-shell">
      <Hero />
      <ProjectGrid />
      <Testimonial />
      <About />
      <Experience />
      <TechStack />
      <Services />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
