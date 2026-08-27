import { Reveal } from "@/components/Reveal";
import { BookCallButton } from "@/components/BookCallButton";

export function FinalCTA() {
  return (
    <section className="section section--light cta-section" id="contact">
      <div className="marquee">
        <div className="marquee__track">
          <span>
            AVAILABLE FOR NEW PROJECTS · SAAS · BUSINESS APPS · AI APPLICATIONS
            · LET&apos;S BUILD ·
          </span>
          <span>
            AVAILABLE FOR NEW PROJECTS · SAAS · BUSINESS APPS · AI APPLICATIONS
            · LET&apos;S BUILD ·
          </span>
        </div>
      </div>
      <div className="container narrow">
        <Reveal className="cta-block">
          <p className="section-label">Start The Conversation</p>
          <h2 className="cta-title">
            Have A Business Problem That Software Could Solve?
          </h2>
          <p className="cta-copy">
            Tell me what you&apos;re trying to build, or simply explain the
            problem you&apos;re facing. You do not need to know the technical
            solution beforehand. That is part of what we&apos;ll figure out.
          </p>
          <div className="hero-actions">
            <BookCallButton className="button button--primary">
              Discuss Your Project
            </BookCallButton>
            <a href="#work" className="button button--secondary">
              View My Work
            </a>
          </div>
          <p className="center-note">
            I typically respond to new project inquiries within 24 hours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
