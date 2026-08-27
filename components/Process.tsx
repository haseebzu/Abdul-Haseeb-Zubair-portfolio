import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    title: "Understand",
    body: "We start with your business, users, existing workflow, and what the software actually needs to solve."
  },
  {
    title: "Design",
    body: "The requirements become a technical plan covering functionality, user experience, data model, and system architecture."
  },
  {
    title: "Build",
    body: "Frontend, backend, database, and required integrations are developed in clear stages and brought together into one working system."
  },
  {
    title: "Deliver & Improve",
    body: "Once the core product works against real requirements, it can be refined through feedback and practical use."
  }
];

export function Process() {
  return (
    <section className="section section--soft">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="How I Work"
            title="From Business Problem"
            accent="To Working Software"
          />
        </Reveal>
        <div className="process-row">
          {steps.map((step, index) => (
            <Reveal key={step.title} className="process-step">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="thinking-flow">
            The objective is not simply to deliver code. It is to deliver
            software that works for the business.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
