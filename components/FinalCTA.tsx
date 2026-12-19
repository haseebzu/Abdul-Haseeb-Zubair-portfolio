import { Reveal } from "@/components/Reveal";

const marqueeText = "AVAILABLE FOR REMOTE ROLES AND NEW PROJECTS · SAAS · BUSINESS APPS · AI APPLICATIONS · LET'S BUILD ·";

export function FinalCTA() {
  return (
    <section className="section section--light cta-section" id="contact">
      <div className="marquee">
        <div className="marquee__track"><span>{marqueeText}</span><span>{marqueeText}</span></div>
      </div>
      <div className="container narrow">
        <Reveal className="cta-block">
          <p className="section-label">Start The Conversation</p>
          <h2 className="cta-title">Have A Business Problem That Software Could Solve?</h2>
          <p className="cta-copy">Tell me what you&apos;re trying to build, or simply explain the problem you&apos;re facing. You do not need to know the technical solution beforehand. That is part of what we&apos;ll figure out.</p>
          <div className="hero-actions"><a href="/Abdul-Haseeb-Zubair-CV.pdf" download className="button button--primary">Download CV</a></div>
          <p className="center-note">Hiring for a remote full-stack role? Email me at abdulhaseebzubair666@gmail.com. I typically respond within 24 hours.</p>
        </Reveal>
      </div>
    </section>
  );
}
