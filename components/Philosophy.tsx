import { Reveal } from "@/components/Reveal";

export function Philosophy() {
  return (
    <section className="section philosophy-section">
      <div className="container">
        <Reveal className="philosophy-layout">
          <div className="philosophy-left">
            <p className="section-label">Philosophy</p>
            <h2 className="philosophy-title">
              <span>Software Should Solve</span>
              <span>The Business</span>
              <span>Problem First.</span>
            </h2>
          </div>

          <div className="philosophy-right">
            <p className="philosophy-lead">
              Good software is not defined by how many technologies it uses. It
              is defined by whether it makes something easier, clearer, faster,
              or more useful for the business using it.
            </p>

            <div className="philosophy-divider" />

            <div className="philosophy-points">
              <div className="philosophy-point">
                <span className="philosophy-point__label">Start With</span>
                <p className="philosophy-point__value">Understand the business.</p>
              </div>
              <div className="philosophy-point">
                <span className="philosophy-point__label">Then Design</span>
                <p className="philosophy-point__value">Design the system around it.</p>
              </div>
            </div>

            <p className="philosophy-standout">
              Build what matters
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
