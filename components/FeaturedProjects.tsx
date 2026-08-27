"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./FeaturedProjects.module.css";

const marqueeText =
  "ONGOING PROJECTS • RECENT WEB DESIGN & DEVELOPMENT WORK • ONGOING PROJECTS • ";

const projects = [
  {
    id: "01",
    title: "OSD Apparels",
    category: "Business Digitization",
    href: "/work/osd-apparels-website",
    image: "/images/featured-project-1.svg",
    alt: "Project mockup for OSD Apparels, a digital business and lead management platform for an apparel manufacturer",
    className: styles.cardExport
  },
  {
    id: "02",
    title: "OUTFITIT",
    category: "E-Commerce Business Platform",
    href: "/work/outfitit",
    image: "/images/featured-project-2.svg",
    alt: "Placeholder mockup for OUTFITIT with storefront, checkout, and management screens",
    className: styles.cardCommerce
  },
  {
    id: "03",
    title: "Procurement SaaS",
    category: "B2B SaaS Platform",
    href: "/work/procurement-saas-platform",
    image: "/images/featured-project-3.svg",
    alt: "Placeholder mockup for a procurement SaaS product showing dashboards and workflow panels",
    className: styles.cardProcurement
  },
  {
    id: "04",
    title: "Company Internal Brain",
    category: "AI Knowledge System",
    href: "/work/company-internal-brain",
    image: "/images/featured-project-4.svg",
    alt: "Placeholder mockup for an AI knowledge system with document search and answer panels",
    className: styles.cardBrain
  },
  {
    id: "05",
    title: "AI Analytics Copilot",
    category: "AI Business Intelligence",
    href: "/work/ai-analytics-copilot",
    image: "/images/featured-project-5.svg",
    alt: "Placeholder mockup for an AI analytics copilot with charts and natural-language query panels",
    className: styles.cardAnalytics
  }
] as const;

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 820);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const exportY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -18 : -90]);
  const commerceY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -24 : -220]);
  const procurementY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -14 : -55]);
  const brainY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -20 : -150]);
  const analyticsY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -12 : -75]);

  const cardTransforms = [exportY, commerceY, procurementY, brainY, analyticsY];

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.marqueeLayer} aria-hidden="true">
        <motion.div
          className={styles.marqueeTrack}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        >
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </motion.div>
      </div>

      <div className={styles.content}>
        <div className={styles.cardsWrap}>
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`${styles.card} ${project.className}`}
              style={{ y: cardTransforms[index] }}
              initial={isMobile ? { opacity: 0, y: 24 } : false}
              whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <Link href={project.href} className={styles.cardLink}>
                <div className={styles.imageWrap}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 819px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.meta}>
                  <span className={styles.metaDivider} />
                  <div className={styles.metaText}>
                    <h3>
                      <span className={styles.metaIndex}>{project.id}</span> {project.title}
                    </h3>
                    <p>{project.category}</p>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
