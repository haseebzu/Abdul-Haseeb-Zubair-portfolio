import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section className="section section--soft" id="about">
      <div className="container about-grid">
        <Reveal>
          <SectionHeading
            label="Who I Am"
            title={"I Build Software\nAround Business\nProblems"}
            accent="Systems That Businesses Can Actually Use"
          />
          <p className="lead-text">
            I&apos;m a full-stack software engineer with 2 years of experience,
            focused on building custom software and AI-powered applications for businesses.
          </p>
          <p className="body-copy">I spent 14 months in a product team at Weteck and now build live platforms for UK and Pakistan clients. I hold a BS Software Engineering from FAST-NUCES and am available for remote roles on UK or US hours.</p>
          <p className="body-copy">
            My approach starts with understanding how a business operates, what
            problem needs to be solved, and what the software actually needs to
            accomplish before deciding how to build it.
          </p>
          <p className="body-copy">
            I work across the full application stack, from interfaces and APIs
            to databases, business logic, and AI capabilities. The goal is not
            to ship disconnected features, but to build complete systems that
            fit the business using them.
          </p>
        </Reveal>

        <Reveal className="portrait-card">
          <div className="portrait-card__frame">
            <div className="portrait-card__photo">
              <Image
                src="/images/Abdul HAseeb zubair.svg"
                alt="Portrait of Abdul Haseeb Zubair"
                fill
                sizes="(max-width: 820px) 100vw, 40vw"
                className="portrait-card__image"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
