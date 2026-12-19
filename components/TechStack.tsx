import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const skillGroups = [
  ["Frontend", ["Next.js (App Router)", "React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "React Hook Form", "Zod", "Framer Motion"]],
  ["Backend", ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "JWT Auth", "RBAC", "Celery", "SQLAlchemy"]],
  ["Databases & Storage", ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "Redis", "Qdrant", "Cloudflare R2 / S3", "MinIO"]],
  ["AI / LLM", ["OpenAI API", "Google Gemini", "xAI Grok", "OpenRouter", "Multi-provider LLM integration", "RAG pipelines", "Embeddings", "Semantic search", "Prompt engineering"]],
  ["DevOps & Testing", ["Docker", "Docker Compose", "GitHub Actions CI/CD", "Vercel", "Jest", "API & integration testing", "Stryker (mutation testing)"]],
  ["Tools", ["Git", "GitHub", "Postman", "Figma"]]
] as const;

export function TechStack() {
  return <section className="section section--soft tech-stack-section" id="stack"><div className="container"><Reveal><SectionHeading label="Tech Stack" title="Tools I Ship With" accent="Full-Stack, Data And AI" /></Reveal><div className="tech-stack-grid">{skillGroups.map(([group, skills]) => <Reveal key={group} className="tech-stack-card"><h3>{group}</h3><div className="tech-stack-card__chips">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></Reveal>)}</div></div></section>;
}
