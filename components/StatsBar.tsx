import { Reveal } from "@/components/Reveal";

const stats = [
  { value: "3+", label: "Years Building Products", cardClass: "trust-bar__item--tall" },
  { value: "7+", label: "Products Shipped", cardClass: "trust-bar__item--featured" },
  { value: "10", label: "Week Full Builds", cardClass: "trust-bar__item--top" },
  { value: "2", label: "Day Proposal Turnaround", cardClass: "trust-bar__item--bottom" }
];

export function StatsBar() {
  return (
    <section className="section section--soft section--tight">
      <div className="container">
        <Reveal>
          <h2 className="stats-bar__title">What You&apos;re Hiring For</h2>
        </Reveal>
        <Reveal className="trust-bar trust-bar--stats">
          {stats.map((stat) => (
            <div key={stat.label} className={`trust-bar__item ${stat.cardClass}`}>
              <span className="trust-bar__mark" aria-hidden="true" />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
