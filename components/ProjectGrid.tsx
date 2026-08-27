"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./FeaturedProjects.module.css";

const featuredProjects = [
  {
    id: "01",
    title: "OSD Apparels",
    tags: ["Business Digitization", "Full-Stack"],
    href: "/work/osd-apparels-website",
    image: "/images/featured-project-1.svg",
    alt: "Project mockup for OSD Apparels, a digital business and lead management platform for an apparel manufacturer",
    className: styles.cardOne
  },
  {
    id: "02",
    title: "OUTFITIT",
    tags: ["Commercial Web App", "Business Admin"],
    href: "/work/outfitit",
    image: "/images/featured-project-2.svg",
    alt: "Project mockup for OUTFITIT, an e-commerce platform with storefront, checkout, and management portals",
    className: styles.cardTwo
  },
  {
    id: "03",
    title: "Procurement SaaS",
    tags: ["B2B SaaS", "Complex Business Logic"],
    href: "/work/procurement-saas-platform",
    image: "/images/featured-project-3.svg",
    alt: "Project mockup for a procurement SaaS platform with workflow and dashboard views",
    className: styles.cardThree
  },
  {
    id: "04",
    title: "Company Internal Brain",
    tags: ["RAG", "AI Knowledge System"],
    href: "/work/company-internal-brain",
    image: "/images/featured-project-4.svg",
    alt: "Project mockup for an AI knowledge system interface with source-backed answers",
    className: styles.cardFour
  },
  {
    id: "05",
    title: "AI Analytics Copilot",
    tags: ["AI Analytics", "Business Intelligence"],
    href: "/work/ai-analytics-copilot",
    image: "/images/featured-project-5.svg",
    alt: "Project mockup for an AI analytics copilot with charts and insight panels",
    className: styles.cardFive
  }
] as const;

export function ProjectGrid() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.content}>
        <SectionHeading
          label="Selected Work"
          title="Selected Work"
          accent="Recent Projects In Business Software, SaaS, And AI Systems"
          align="center"
        />

        <div className={styles.showcase}>
          <div className={styles.cardsGrid}>
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className={`${styles.projectCard} ${project.className}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
              >
                <Link href={project.href} className={styles.cardLink}>
                  <div className={styles.imageWrap}>
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 819px) 100vw, (max-width: 1180px) 50vw, 33vw"
                      className={styles.image}
                    />
                    <div className={styles.imageOverlay} />
                    <div className={styles.cardMeta}>
                      <div className={styles.cardHeader}>
                        <span className={styles.cardIndex}>{project.id}</span>
                        <span className={styles.expandButton} aria-hidden="true">
                          <ArrowUpRight size={18} strokeWidth={2.1} />
                        </span>
                      </div>

                      <div className={styles.cardText}>
                        <h3>{project.title}</h3>
                        <p className={styles.cardTags}>
                          {project.tags.map((tag, tagIndex) => (
                            <span key={tag}>
                              {tagIndex > 0 ? (
                                <span className={styles.tagBullet} aria-hidden="true" />
                              ) : null}
                              {tag}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
