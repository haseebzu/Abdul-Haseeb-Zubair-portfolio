import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillsScroll } from "@/components/SkillsScroll";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="What I Build"
            title="Custom Systems"
            accent="For SaaS, Operations, And AI"
          />
        </Reveal>
        <SkillsScroll />
      </div>
    </section>
  );
}
