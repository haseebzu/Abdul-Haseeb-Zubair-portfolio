import { Reveal } from "@/components/Reveal";

export function Testimonial() {
  return (
    <section className="section testimonial-section">
      <div className="container narrow">
        <Reveal className="testimonial-block">
          <span className="quote-mark">&ldquo;</span>
          <p>
            Working with them was a great experience. I was particularly
            impressed by their professionalism, quality of work, and ability to
            deliver on time. We&apos;re very satisfied with the final result and
            look forward to working with them again on future projects.
          </p>
          <p className="headline-stack__accent">Founder, OSD Apparels</p>
        </Reveal>
      </div>
    </section>
  );
}
