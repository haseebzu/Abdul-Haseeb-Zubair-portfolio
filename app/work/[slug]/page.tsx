import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { projects } from "@/lib/projects";

type WorkDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function WorkDetailPage({ params }: WorkDetailPageProps) {
  const project = projects.find((entry) => entry.slug === params.slug);

  if (!project) {
    notFound();
  }

  const caseStudy = project.caseStudy;

  return (
    <main className="site-shell">
      <section className="section project-detail">
        <div className="container">
          <Link href="/#work" className="text-link">
            Back to work
          </Link>
          <div className="project-detail__hero">
            <div>
              <p className="section-label">{project.category}</p>
              <h1 className="detail-title">{project.name}</h1>
              <p className="detail-summary">{project.summary}</p>
              {project.videoDemo || project.links.demo ? (
                <div className="detail-actions detail-actions--hero">
                  {project.videoDemo ? (
                    project.videoDemo.externalUrl ? (
                      <a
                        href={project.videoDemo.externalUrl}
                        className="button button--primary"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo
                      </a>
                    ) : (
                      <a href="#live-demo" className="button button--primary">
                        Live Demo
                      </a>
                    )
                  ) : null}
                  {project.links.demo ? (
                    <a href={project.links.demo} className="button button--primary">
                      Live Demo
                    </a>
                  ) : null}
                </div>
              ) : null}
              {(project.client || project.location || project.status) ? (
                <ul className="stack-list" style={{ marginTop: "1rem" }}>
                  {project.client ? <li>{project.client}</li> : null}
                  {project.location ? <li>{project.location}</li> : null}
                  {project.status ? <li>{project.status}</li> : null}
                </ul>
              ) : null}
            </div>
            <div
              className="project-card__visual project-card__visual--detail"
              style={{ background: project.gradient }}
            >
              <span>{project.shortLabel}</span>
              <strong>{project.year}</strong>
            </div>
          </div>

          {project.videoDemo ? (
            <section id="live-demo" className="project-demo" aria-labelledby="live-demo-title">
              <div className="project-demo__heading">
                <p className="section-label">Product Walkthrough</p>
                <h2 id="live-demo-title">Live Demo</h2>
              </div>
              {project.videoDemo.embedUrl ? (
                <iframe
                  className="project-demo__video"
                  src={project.videoDemo.embedUrl}
                  title={project.videoDemo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  className="project-demo__video"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={project.videoDemo.title}
                >
                  <source src={project.videoDemo.src} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              )}
            </section>
          ) : null}

          <div className="detail-grid">
            {caseStudy?.overview ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Project Overview</h2>
                <div className="detail-meta-grid">
                  {caseStudy.overview.projectType ? (
                    <div>
                      <span className="detail-meta-label">Project Type</span>
                      <p>{caseStudy.overview.projectType}</p>
                    </div>
                  ) : null}
                  {caseStudy.overview.domain ? (
                    <div>
                      <span className="detail-meta-label">Domain</span>
                      <p>{caseStudy.overview.domain}</p>
                    </div>
                  ) : null}
                  {caseStudy.overview.focus ? (
                    <div>
                      <span className="detail-meta-label">My Focus</span>
                      <p>{caseStudy.overview.focus}</p>
                    </div>
                  ) : null}
                </div>
              </article>
            ) : null}
            <article className="detail-panel">
              <h2>The Problem</h2>
              <p>{project.problem}</p>
            </article>
            <article className="detail-panel">
              <h2>What I Built</h2>
              <p>{project.solution}</p>
            </article>
            <article className="detail-panel">
              <h2>Impact</h2>
              <p>{project.impact}</p>
            </article>
            {caseStudy?.lifecycle?.length ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Product Workflow</h2>
                <ul className="detail-flow-list">
                  {caseStudy.lifecycle.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {project.highlights?.length ? (
              <article className="detail-panel">
                <h2>Case Study Highlights</h2>
                <ul className="stack-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {caseStudy?.capabilities?.length ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Core Platform Capabilities</h2>
                <div className="detail-section-list">
                  {caseStudy.capabilities.map((item) => (
                    <div key={item.title} className="detail-section-item">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            ) : null}
            {caseStudy?.aiFeatures?.length ? (
              <article className="detail-panel detail-panel--wide">
                <h2>AI-Assisted Features</h2>
                <div className="detail-section-list">
                  {caseStudy.aiFeatures.map((item) => (
                    <div key={item.title} className="detail-section-item">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            ) : null}
            <article className="detail-panel">
              <h2>Demonstrates</h2>
              <ul className="stack-list">
                {project.demonstrates.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="detail-panel">
              <h2>Stack</h2>
              <ul className="stack-list">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            {caseStudy?.architecture ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Architecture</h2>
                <div className="detail-section-list">
                  {caseStudy.architecture.frontend?.length ? (
                    <div className="detail-section-item">
                      <h3>Frontend</h3>
                      <ul className="stack-list">
                        {caseStudy.architecture.frontend.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {caseStudy.architecture.backend?.length ? (
                    <div className="detail-section-item">
                      <h3>Backend</h3>
                      <ul className="stack-list">
                        {caseStudy.architecture.backend.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {caseStudy.architecture.database ? (
                    <div className="detail-section-item">
                      <h3>Database</h3>
                      <p>{caseStudy.architecture.database}</p>
                    </div>
                  ) : null}
                  {caseStudy.architecture.authentication ? (
                    <div className="detail-section-item">
                      <h3>Authentication & Security</h3>
                      <p>{caseStudy.architecture.authentication}</p>
                    </div>
                  ) : null}
                  {caseStudy.architecture.additionalServices?.length ? (
                    <div className="detail-section-item">
                      <h3>Additional Services</h3>
                      <ul className="stack-list">
                        {caseStudy.architecture.additionalServices.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {caseStudy.architecture.notes?.length ? (
                    <div className="detail-section-item">
                      <h3>System Notes</h3>
                      <ul className="detail-bullet-list">
                        {caseStudy.architecture.notes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {caseStudy.architecture.diagram ? (
                    <div className="detail-section-item">
                      <h3>Architecture Overview</h3>
                      <pre className="detail-diagram">{caseStudy.architecture.diagram}</pre>
                    </div>
                  ) : null}
                </div>
              </article>
            ) : null}
            {caseStudy?.challenges?.length ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Key Engineering Challenges</h2>
                <div className="detail-section-list">
                  {caseStudy.challenges.map((item) => (
                    <div key={item.title} className="detail-section-item">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            ) : null}
            {caseStudy?.testing?.length ? (
              <article className="detail-panel">
                <h2>Testing</h2>
                <ul className="stack-list">
                  {caseStudy.testing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {caseStudy?.context ? (
              <article className="detail-panel">
                <h2>Project Context</h2>
                <p>{caseStudy.context}</p>
              </article>
            ) : null}
            {caseStudy?.takeaway ? (
              <article className="detail-panel detail-panel--wide">
                <h2>Key Takeaway</h2>
                <p>{caseStudy.takeaway}</p>
              </article>
            ) : null}
          </div>

          {project.links.github ? (
            <div className="detail-actions">
              <a href={project.links.github} className="button button--secondary">
                GitHub
              </a>
            </div>
          ) : null}
        </div>
      </section>
      <Footer />
    </main>
  );
}
