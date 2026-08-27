import { Check, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const fitChecklist = [
  "You need more than a basic template website.",
  "You have a business problem that could benefit from custom software.",
  "You're building a SaaS or web-based product.",
  "Your business needs a portal, dashboard, or management application.",
  "You want useful AI capabilities added to an existing or new application.",
  "You want thoughtful engineering instead of the cheapest possible implementation."
];

const notFitChecklist = [
  "You're only looking for the lowest-cost developer available.",
  "You need a simple template installed with minimal customization.",
  "You expect complex software without requirements, communication, or iteration.",
  "You want AI added only because it is currently popular."
];

export function FitQualifier() {
  return (
    <section className="section section--light">
      <div className="container narrow">
        <Reveal>
          <SectionHeading
            label="Is This The Right Fit?"
            title="We're Probably A Good Fit If..."
            accent="You Need Software Built Around A Real Business Need"
            align="center"
          />
          <div className="check-grid">
            {fitChecklist.map((item) => (
              <div key={item} className="check-item">
                <Check size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <h3 className="fit-subtitle">Probably Not A Fit If...</h3>
          <div className="check-grid">
            {notFitChecklist.map((item) => (
              <div key={item} className="check-item check-item--negative">
                <X size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
