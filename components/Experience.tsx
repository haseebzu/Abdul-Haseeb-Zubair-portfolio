import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const roles = [
  {
    role: "Freelance Full-Stack Engineer",
    company: "Self-employed (Upwork + direct clients)",
    meta: "Remote, UK & Pakistan clients",
    date: "2026–Present",
    bullets: [
      "Built OSD Apparels: a public Next.js website and protected admin portal for enquiries, blog, testimonials, and settings; the live site has 3,000+ Google search impressions and 1,000+ clicks.",
      "Replaced email-based enquiries with quote forms, artwork uploads to Cloudflare R2, automatic confirmation emails, and Supabase for PostgreSQL, authentication, and row-level security.",
      "Built OUTFITIT for a UK e-commerce brand: storefront plus manager and admin portals for catalog, orders, drops, discounts, staff, and analytics."
    ]
  },
  {
    role: "Full-Stack MERN Developer",
    company: "Weteck",
    meta: "Product team",
    date: "Jan 2025–Feb 2026",
    bullets: [
      "Built full-stack applications end to end with React, Next.js, TypeScript, Node.js, Express, and MongoDB.",
      "Turned Figma designs into accessible UI components and created REST APIs for web and mobile clients.",
      "Implemented JWT authentication, RBAC, and secure data handling while contributing to code reviews and agile ceremonies."
    ]
  }
];

export function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <Reveal>
          <SectionHeading label="Experience" title="2 Years Shipping Software" accent="In A Product Team And For My Own Clients" />
        </Reveal>
        <div className="experience-list">
          {roles.map((role) => (
            <Reveal key={role.role} className="experience-card">
              <div className="experience-card__top">
                <div><h3>{role.role}</h3><p>{role.company} · {role.meta}</p></div>
                <span className="experience-card__date">{role.date}</span>
              </div>
              <ul className="experience-card__list">
                {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </Reveal>
          ))}
          <Reveal className="experience-card experience-card--education">
            <div className="experience-card__top">
              <div><p className="experience-card__eyebrow">Education</p><h3>BS Software Engineering</h3><p>FAST-NUCES Chiniot-Faisalabad</p></div>
              <span className="experience-card__date">Aug 2022–Jun 2026</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="experience-actions">
          <a href="/Abdul-Haseeb-Zubair-CV.pdf" download className="button button--primary">Download CV (PDF)</a>
          <a href="#work" className="button button--secondary">View My Work</a>
        </Reveal>
      </div>
    </section>
  );
}
